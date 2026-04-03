import type { NextApiRequest, NextApiResponse } from "next";
import { authenticateAdminRequest } from "../../../lib/admin-auth";
import { getSupabaseAdminClient } from "../../../lib/supabase-admin";

type ProgramListRow = {
  id: string;
  title: string;
  slug: string;
  status: string;
  program_offerings?: { id: string }[] | null;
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

  const [freeSessions, cohorts, blogs, freeSessionPrograms, cohortPrograms] = await Promise.all([
    supabase
      .from("programs")
      .select("id", { count: "exact", head: true })
      .eq("program_type", "free_session"),
    supabase
      .from("programs")
      .select("id", { count: "exact", head: true })
      .eq("program_type", "cohort"),
    supabase.from("blog_posts").select("id", { count: "exact", head: true }),
    supabase
      .from("programs")
      .select("id, title, slug, status, program_offerings(id)")
      .eq("program_type", "free_session")
      .order("title", { ascending: true }),
    supabase
      .from("programs")
      .select("id, title, slug, status, program_offerings(id)")
      .eq("program_type", "cohort")
      .order("title", { ascending: true }),
  ]);

  return res.status(200).json({
    email: auth.user.email,
    counts: {
      freeSessions: freeSessions.count ?? 0,
      cohorts: cohorts.count ?? 0,
      blogs: blogs.count ?? 0,
    },
    programs: {
      freeSessions: ((freeSessionPrograms.data ?? []) as ProgramListRow[]).map((program) => ({
        id: program.id,
        title: program.title,
        slug: program.slug,
        status: program.status,
        offeringCount: Array.isArray(program.program_offerings) ? program.program_offerings.length : 0,
      })),
      cohorts: ((cohortPrograms.data ?? []) as ProgramListRow[]).map((program) => ({
        id: program.id,
        title: program.title,
        slug: program.slug,
        status: program.status,
        offeringCount: Array.isArray(program.program_offerings) ? program.program_offerings.length : 0,
      })),
    },
  });
}
