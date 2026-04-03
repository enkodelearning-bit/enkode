import type { NextApiRequest, NextApiResponse } from "next";
import { authenticateAdminRequest } from "../../../../lib/admin-auth";
import { buildCourseOfferingUpdate, buildFreeSessionOfferingUpdate } from "../../../../lib/admin-content";
import { getSupabaseAdminClient } from "../../../../lib/supabase-admin";

type ExistingOffering = {
  id: string;
  program_id: string;
  programs: {
    title: string;
    program_type: "free_session" | "cohort";
  };
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "PATCH" && req.method !== "DELETE") {
    res.setHeader("Allow", "PATCH, DELETE");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const auth = await authenticateAdminRequest(req);

  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.message });
  }

  const offeringId = typeof req.query.id === "string" ? req.query.id : null;

  if (!offeringId) {
    return res.status(400).json({ error: "Offering id is required." });
  }

  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return res.status(500).json({ error: "Supabase admin client is not configured." });
  }

  const { data: existingOffering, error: existingOfferingError } = await supabase
    .from("program_offerings")
    .select("id, program_id, programs!inner(title, program_type)")
    .eq("id", offeringId)
    .single();

  if (existingOfferingError || !existingOffering) {
    return res.status(404).json({ error: "Offering not found." });
  }

  const offering = existingOffering as unknown as ExistingOffering;

  if (req.method === "DELETE") {
    const { error } = await supabase.from("program_offerings").delete().eq("id", offeringId);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json({ message: `Offering deleted from ${offering.programs.title}.` });
  }

  try {
    const payload =
      offering.programs.program_type === "free_session"
        ? buildFreeSessionOfferingUpdate((req.body || {}) as Record<string, unknown>)
        : buildCourseOfferingUpdate((req.body || {}) as Record<string, unknown>);

    const { error } = await supabase
      .from("program_offerings")
      .update({
        ...payload,
        updated_at: new Date().toISOString(),
      })
      .eq("id", offeringId);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json({ message: `Offering updated for ${offering.programs.title}.` });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to update offering.";
    return res.status(400).json({ error: message });
  }
}
