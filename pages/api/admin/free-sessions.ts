import type { NextApiRequest, NextApiResponse } from "next";
import { authenticateAdminRequest } from "../../../lib/admin-auth";
import { buildFreeSessionInsert, buildFreeSessionOfferingInsert } from "../../../lib/admin-content";
import { getSupabaseAdminClient } from "../../../lib/supabase-admin";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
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

  try {
    const existingProgramId =
      typeof req.body?.programId === "string" && req.body.programId.trim()
        ? req.body.programId.trim()
        : null;

    if (existingProgramId) {
      const { data: existingProgram, error: existingProgramError } = await supabase
        .from("programs")
        .select("id, title, program_type")
        .eq("id", existingProgramId)
        .single();

      if (existingProgramError || !existingProgram) {
        return res.status(404).json({ error: "Existing free session program not found." });
      }

      if (existingProgram.program_type !== "free_session") {
        return res.status(400).json({ error: "Selected program is not a free session." });
      }

      const offering = buildFreeSessionOfferingInsert((req.body || {}) as Record<string, unknown>);
      const { error: offeringError } = await supabase.from("program_offerings").insert({
        ...offering,
        program_id: existingProgramId,
      });

      if (offeringError) {
        return res.status(400).json({ error: offeringError.message });
      }

      return res.status(201).json({
        message: `Offering added to ${existingProgram.title}.`,
        record: { id: existingProgramId },
      });
    }

    const payload = buildFreeSessionInsert((req.body || {}) as Record<string, unknown>);
    const { data, error } = await supabase
      .from("programs")
      .insert(payload.program)
      .select("id, slug")
      .single();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    const programId = data?.id;

    if (!programId) {
      return res.status(400).json({ error: "Program was created without an id." });
    }

    const { error: offeringError } = await supabase.from("program_offerings").insert({
      ...payload.offering,
      program_id: programId,
    });

    if (offeringError) {
      await supabase.from("programs").delete().eq("id", programId);
      return res.status(400).json({ error: offeringError.message });
    }

    return res.status(201).json({ message: "Free session created.", record: data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create free session.";
    return res.status(400).json({ error: message });
  }
}
