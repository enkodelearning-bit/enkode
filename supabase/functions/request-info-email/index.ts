import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") ?? "";
const RESEND_FROM = Deno.env.get("RESEND_FROM") ?? "";
const RESEND_TO = Deno.env.get("RESEND_TO") ?? "";
const WEBHOOK_SECRET = Deno.env.get("WEBHOOK_SECRET") ?? "";

type WebhookPayload = {
  type?: string;
  record?: Record<string, unknown>;
  old_record?: Record<string, unknown> | null;
};

type RequestInfoRecord = {
  id?: string | number | null;
  parent_name?: string | null;
  student_name?: string | null;
  email?: string | null;
  phone?: string | null;
  age?: string | null;
  program?: string | null;
  contact?: string | null;
  message?: string | null;
  created_at?: string | null;
};

type EmailInput = {
  to: string | string[];
  subject: string;
  html: string;
  idempotencyKey?: string;
};

const stringifyField = (value: unknown) => {
  if (value === null || value === undefined || value === "") return "-";
  return String(value);
};

const hasValue = (value: unknown) =>
  !(value === null || value === undefined || String(value).trim() === "");

const escapeHtml = (value: unknown) =>
  stringifyField(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

async function sendEmail({ to, subject, html, idempotencyKey }: EmailInput) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${RESEND_API_KEY}`,
  };

  if (idempotencyKey) {
    headers["Idempotency-Key"] = idempotencyKey;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers,
    body: JSON.stringify({
      from: RESEND_FROM,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Failed to send email");
  }

  return response.json();
}

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  if (WEBHOOK_SECRET) {
    const incoming = req.headers.get("x-webhook-secret");
    if (!incoming || incoming !== WEBHOOK_SECRET) {
      return new Response("Unauthorized", { status: 401 });
    }
  }

  if (!RESEND_API_KEY || !RESEND_FROM || !RESEND_TO) {
    return new Response("Missing email configuration", { status: 500 });
  }

  const payload = (await req.json()) as WebhookPayload;
  const record = (payload.record ?? {}) as RequestInfoRecord;

  if (payload.type && payload.type !== "INSERT") {
    return new Response(JSON.stringify({ ok: true, skipped: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (!hasValue(record.email)) {
    return new Response("Missing request record email", { status: 400 });
  }

  const studentName = stringifyField(record.student_name);
  const requestId = hasValue(record.id) ? String(record.id) : crypto.randomUUID();
  const adminRecipients = RESEND_TO.split(",")
    .map((recipient) => recipient.trim())
    .filter(Boolean);
  const programText = hasValue(record.program)
    ? ` for <strong>${escapeHtml(record.program)}</strong>`
    : "";
  const contactText = hasValue(record.contact)
    ? ` by ${escapeHtml(record.contact)}`
    : "";
  const parentName = hasValue(record.parent_name) ? escapeHtml(record.parent_name) : "there";

  if (!adminRecipients.length) {
    return new Response("Missing admin recipient configuration", { status: 500 });
  }

  const adminSubject = `New Request Info: ${studentName}`;
  const adminHtml = `
    <div style="font-family: Arial, sans-serif; color: #14324a; line-height: 1.6;">
      <h2 style="margin-bottom: 16px;">New Request Info Submission</h2>
      <p><strong>Parent/Guardian:</strong> ${escapeHtml(record.parent_name)}</p>
      <p><strong>Student:</strong> ${escapeHtml(record.student_name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(record.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(record.phone)}</p>
      <p><strong>Age:</strong> ${escapeHtml(record.age)}</p>
      <p><strong>Program:</strong> ${escapeHtml(record.program)}</p>
      <p><strong>Preferred Contact:</strong> ${escapeHtml(record.contact)}</p>
      <p><strong>Message:</strong> ${escapeHtml(record.message)}</p>
      <p><strong>Submitted:</strong> ${escapeHtml(record.created_at)}</p>
    </div>
  `;

  const parentSubject = "We received your Enkode request";
  const parentHtml = `
    <div style="font-family: Arial, sans-serif; color: #14324a; line-height: 1.7; max-width: 640px;">
      <h2 style="margin-bottom: 16px;">Thanks for reaching out to Enkode</h2>
      <p>Hi ${parentName},</p>
      <p>
        We received your request for ${escapeHtml(record.student_name)}${programText}.
        Our team will review the details and follow up soon${contactText}.
      </p>
      <p>
        Here is a quick copy of what we received:
      </p>
      <ul style="padding-left: 20px;">
        <li><strong>Student:</strong> ${escapeHtml(record.student_name)}</li>
        <li><strong>Age:</strong> ${escapeHtml(record.age)}</li>
        <li><strong>Program of interest:</strong> ${escapeHtml(record.program)}</li>
        <li><strong>Preferred contact:</strong> ${escapeHtml(record.contact)}</li>
      </ul>
      <p>
        If you need to share anything else before we reach out, send another request through the Enkode site and we will keep everything together.
      </p>
      <p style="margin-top: 24px;">
        Enkode<br />
        Live, small-group coding classes
      </p>
    </div>
  `;

  try {
    const results = await Promise.allSettled([
      sendEmail({
        to: adminRecipients,
        subject: adminSubject,
        html: adminHtml,
        idempotencyKey: `request-info-admin-${requestId}`,
      }),
      sendEmail({
        to: String(record.email),
        subject: parentSubject,
        html: parentHtml,
        idempotencyKey: `request-info-parent-${requestId}`,
      }),
    ]);

    const failedResult = results.find((result) => result.status === "rejected");

    if (failedResult?.status === "rejected") {
      return new Response(String(failedResult.reason ?? "Email send failed"), {
        status: 500,
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(String(error ?? "Email send failed"), { status: 500 });
  }
});
