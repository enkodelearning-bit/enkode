import type { NextApiRequest, NextApiResponse } from "next";
import { getSupabaseAdminClient } from "../../lib/supabase-admin";

type RequestInfoBody = {
  parentName?: string;
  studentName?: string;
  email?: string;
  phone?: string;
  age?: string;
  program?: string;
  contact?: string;
  message?: string;
};

type RequestInfoResponse =
  | { ok: true }
  | { ok: false; error: string };

type SavedRequestInfo = {
  id: number | string;
  parent_name: string;
  student_name: string;
  email: string;
  phone: string | null;
  age: string;
  program: string | null;
  contact: string | null;
  message: string | null;
  created_at?: string | null;
};

async function triggerRequestInfoEmails(record: SavedRequestInfo) {
  const supabaseUrl = process.env.SUPABASE_URL;

  if (!supabaseUrl) {
    return;
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (process.env.WEBHOOK_SECRET) {
    headers["x-webhook-secret"] = process.env.WEBHOOK_SECRET;
  }

  try {
    const response = await fetch(`${supabaseUrl}/functions/v1/request-info-email`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        type: "INSERT",
        record,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Failed to send request info emails", errorText);
    }
  } catch (error) {
    console.error("Failed to invoke request info email function", error);
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<RequestInfoResponse>,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return res.status(500).json({ ok: false, error: "Server is not configured" });
  }

  const {
    parentName,
    studentName,
    email,
    phone,
    age,
    program,
    contact,
    message,
  } = (req.body || {}) as RequestInfoBody;

  const cleaned = {
    parentName: typeof parentName === "string" ? parentName.trim() : "",
    studentName: typeof studentName === "string" ? studentName.trim() : "",
    email: typeof email === "string" ? email.trim() : "",
    phone: typeof phone === "string" ? phone.trim() : null,
    age: typeof age === "string" ? age.trim() : "",
    program: typeof program === "string" ? program.trim() : null,
    contact: typeof contact === "string" ? contact.trim() : null,
    message: typeof message === "string" ? message.trim() : null,
  };

  if (!cleaned.parentName || !cleaned.studentName || !cleaned.email || !cleaned.age) {
    return res.status(400).json({ ok: false, error: "Missing required fields" });
  }

  const { data, error } = await supabase
    .from("request_info")
    .insert({
      parent_name: cleaned.parentName,
      student_name: cleaned.studentName,
      email: cleaned.email,
      phone: cleaned.phone,
      age: cleaned.age,
      program: cleaned.program,
      contact: cleaned.contact,
      message: cleaned.message,
    })
    .select("*")
    .single();

  if (error) {
    return res.status(500).json({ ok: false, error: "Database error" });
  }

  if (data) {
    await triggerRequestInfoEmails(data as SavedRequestInfo);
  }

  return res.status(200).json({ ok: true });
}
