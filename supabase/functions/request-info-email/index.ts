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

const stringifyField = (value: unknown) => {
  if (value === null || value === undefined || value === "") return "-";
  return String(value);
};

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
  const record = payload.record ?? {};

  const studentName = stringifyField(record.student_name);
  const subject = `New Request Info: ${studentName}`;

  const html = `
    <h2>New Request Info Submission</h2>
    <p><strong>Parent/Guardian:</strong> ${stringifyField(record.parent_name)}</p>
    <p><strong>Student:</strong> ${stringifyField(record.student_name)}</p>
    <p><strong>Email:</strong> ${stringifyField(record.email)}</p>
    <p><strong>Phone:</strong> ${stringifyField(record.phone)}</p>
    <p><strong>Age:</strong> ${stringifyField(record.age)}</p>
    <p><strong>Program:</strong> ${stringifyField(record.program)}</p>
    <p><strong>Preferred Contact:</strong> ${stringifyField(record.contact)}</p>
    <p><strong>Message:</strong> ${stringifyField(record.message)}</p>
    <p><strong>Submitted:</strong> ${stringifyField(record.created_at)}</p>
  `;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${RESEND_API_KEY}`,
  };

  if (record.id) {
    headers["Idempotency-Key"] = `request-info-${record.id}`;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers,
    body: JSON.stringify({
      from: RESEND_FROM,
      to: [RESEND_TO],
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    return new Response(errorText, { status: 500 });
  }

  const data = await res.json();
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
});
