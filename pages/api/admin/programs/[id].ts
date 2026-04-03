import type { NextApiRequest, NextApiResponse } from "next";
import { authenticateAdminRequest } from "../../../../lib/admin-auth";
import { buildCourseProgramUpdate, buildFreeSessionProgramUpdate } from "../../../../lib/admin-content";
import { getSupabaseAdminClient } from "../../../../lib/supabase-admin";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "PATCH" && req.method !== "DELETE") {
    res.setHeader("Allow", "PATCH, DELETE");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const auth = await authenticateAdminRequest(req);

  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.message });
  }

  const programId = typeof req.query.id === "string" ? req.query.id : null;

  if (!programId) {
    return res.status(400).json({ error: "Program id is required." });
  }

  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return res.status(500).json({ error: "Supabase admin client is not configured." });
  }

  const { data: existingProgram, error: existingProgramError } = await supabase
    .from("programs")
    .select("id, title, program_type")
    .eq("id", programId)
    .single();

  if (existingProgramError || !existingProgram) {
    return res.status(404).json({ error: "Program not found." });
  }

  if (req.method === "DELETE") {
    const { error } = await supabase.from("programs").delete().eq("id", programId);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json({ message: `${existingProgram.title} deleted.` });
  }

  try {
    const payload =
      existingProgram.program_type === "free_session"
        ? buildFreeSessionProgramUpdate((req.body || {}) as Record<string, unknown>)
        : buildCourseProgramUpdate((req.body || {}) as Record<string, unknown>);

    const { error } = await supabase
      .from("programs")
      .update({
        ...payload,
        updated_at: new Date().toISOString(),
      })
      .eq("id", programId);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json({ message: `${existingProgram.title} updated.` });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to update program.";
    return res.status(400).json({ error: message });
  }
}
