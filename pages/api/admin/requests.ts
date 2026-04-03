import type { NextApiRequest, NextApiResponse } from "next";
import { authenticateAdminRequest } from "../../../lib/admin-auth";
import { getSupabaseAdminClient } from "../../../lib/supabase-admin";

type RequestInfoRow = {
  id: string;
  parent_name: string;
  student_name: string;
  email: string;
  phone: string | null;
  age: string;
  program: string | null;
  contact: string | null;
  message: string | null;
  created_at: string;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const auth = await authenticateAdminRequest(req);

  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.message });
  }

  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return res.status(500).json({ error: "Supabase admin client is not configured." });
  }

  const { data, error } = await supabase
    .from("request_info")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.status(200).json((data ?? []) as RequestInfoRow[]);
}
