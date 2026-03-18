import type { NextApiRequest, NextApiResponse } from "next";
import { createClient } from "@supabase/supabase-js";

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

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<RequestInfoResponse>,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    return res.status(500).json({ ok: false, error: "Server is not configured" });
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false },
  });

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

  const { error } = await supabase.from("request_info").insert({
    parent_name: cleaned.parentName,
    student_name: cleaned.studentName,
    email: cleaned.email,
    phone: cleaned.phone,
    age: cleaned.age,
    program: cleaned.program,
    contact: cleaned.contact,
    message: cleaned.message,
  });

  if (error) {
    return res.status(500).json({ ok: false, error: "Database error" });
  }

  return res.status(200).json({ ok: true });
}
