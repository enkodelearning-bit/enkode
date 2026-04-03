import type { NextApiRequest, NextApiResponse } from "next";
import { authenticateAdminRequest } from "../../../../lib/admin-auth";
import { getSupabaseAdminClient } from "../../../../lib/supabase-admin";

type OfferingRow = {
  id: string;
  slug?: string | null;
  display_dates: string | null;
  start_date: string | null;
  end_date: string | null;
  meeting_pattern: string | null;
  meeting_time: string | null;
  timezone: string | null;
  featured: boolean | null;
  sort_order: number | null;
  visibility: string | null;
  created_at: string | null;
};

type ProgramRow = {
  id: string;
  slug: string;
  title: string;
  page_title: string | null;
  program_type: "free_session" | "cohort";
  level: string | null;
  min_age: number | null;
  max_age: number | null;
  age_range: string | null;
  track_label: string | null;
  summary: string | null;
  description: string | null;
  bullets: unknown;
  format: string | null;
  image: string | null;
  register_url: string | null;
  learn_more_href: string | null;
  enroll_href: string | null;
  detail_path: string | null;
  hero_badge_label: string | null;
  back_href: string | null;
  featured: boolean | null;
  sort_order: number | null;
  status: string | null;
  program_offerings?: OfferingRow[] | null;
};

function toStringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function compareOfferings(left: OfferingRow, right: OfferingRow) {
  const leftStart = left.start_date ? Date.parse(`${left.start_date}T00:00:00Z`) : Number.MAX_SAFE_INTEGER;
  const rightStart = right.start_date ? Date.parse(`${right.start_date}T00:00:00Z`) : Number.MAX_SAFE_INTEGER;

  if (leftStart !== rightStart) {
    return leftStart - rightStart;
  }

  const leftSort = left.sort_order ?? 0;
  const rightSort = right.sort_order ?? 0;

  if (leftSort !== rightSort) {
    return leftSort - rightSort;
  }

  return (left.created_at || "").localeCompare(right.created_at || "");
}

function mapProgram(row: ProgramRow) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    pageTitle: row.page_title || "",
    type: row.program_type,
    level: row.level || "",
    minAge: row.min_age,
    maxAge: row.max_age,
    ageRange: row.age_range || "",
    track: row.track_label || "",
    summary: row.summary || "",
    description: row.description || "",
    bullets: toStringArray(row.bullets),
    format: row.format || "",
    image: row.image || "",
    registerUrl: row.register_url || "",
    learnMoreHref: row.learn_more_href || "",
    enrollHref: row.enroll_href || "",
    detailPath: row.detail_path || "",
    heroBadgeLabel: row.hero_badge_label || "",
    backHref: row.back_href || "",
    featured: row.featured ?? false,
    sortOrder: row.sort_order ?? 0,
    status: row.status || "draft",
    offeringCount: Array.isArray(row.program_offerings) ? row.program_offerings.length : 0,
    offerings: (row.program_offerings ?? []).slice().sort(compareOfferings).map((offering) => ({
      id: offering.id,
      slug: offering.slug || "",
      displayDates: offering.display_dates || "",
      startDate: offering.start_date || "",
      endDate: offering.end_date || "",
      meetingPattern: offering.meeting_pattern || "",
      meetingTime: offering.meeting_time || "",
      timezone: offering.timezone || "America/New_York",
      featured: offering.featured ?? false,
      sortOrder: offering.sort_order ?? 0,
      visibility: offering.visibility || "public",
    })),
  };
}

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

  const queryWithSlug = () =>
    supabase
      .from("programs")
      .select(
        "id, slug, title, page_title, program_type, level, min_age, max_age, age_range, track_label, summary, description, bullets, format, image, register_url, learn_more_href, enroll_href, detail_path, hero_badge_label, back_href, featured, sort_order, status, program_offerings(id, slug, display_dates, start_date, end_date, meeting_pattern, meeting_time, timezone, featured, sort_order, visibility, created_at)"
      )
      .order("title", { ascending: true });

  const queryWithoutSlug = () =>
    supabase
      .from("programs")
      .select(
        "id, slug, title, page_title, program_type, level, min_age, max_age, age_range, track_label, summary, description, bullets, format, image, register_url, learn_more_href, enroll_href, detail_path, hero_badge_label, back_href, featured, sort_order, status, program_offerings(id, display_dates, start_date, end_date, meeting_pattern, meeting_time, timezone, featured, sort_order, visibility, created_at)"
      )
      .order("title", { ascending: true });

  const resultWithSlug = await queryWithSlug();
  let rowsData: unknown = resultWithSlug.data;
  let rowsError: { message: string } | null = resultWithSlug.error
    ? { message: resultWithSlug.error.message }
    : null;

  if (rowsError && /program_offerings.*slug.*does not exist/i.test(rowsError.message)) {
    const resultWithoutSlug = await queryWithoutSlug();
    rowsData = resultWithoutSlug.data;
    rowsError = resultWithoutSlug.error ? { message: resultWithoutSlug.error.message } : null;
  }

  if (rowsError) {
    return res.status(400).json({ error: rowsError.message });
  }

  const rows = (rowsData ?? []) as ProgramRow[];

  return res.status(200).json({
    freeSessions: rows.filter((row) => row.program_type === "free_session").map(mapProgram),
    cohorts: rows.filter((row) => row.program_type === "cohort").map(mapProgram),
  });
}
