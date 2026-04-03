import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseAdminClient } from "./supabase-admin";

export type FreeSessionProgram = {
  id: string;
  slug: string;
  offeringSlug: string | null;
  title: string;
  pageTitle: string;
  level: string;
  image: string;
  description: string;
  bullets: string[];
  sessionDates: string;
  startDate: string | null;
  endDate: string | null;
  meetingTime: string | null;
  timezone: string | null;
  format: string;
  minAge: number | null;
  maxAge: number | null;
  ageRange: string;
  detailPath: string;
  registerUrl: string;
  enrollHref: string;
  heroBadgeLabel: string | null;
  cardBadgeLabel: string;
  sortOrder: number;
  featured: boolean;
  backHref: string | null;
};

export type PaidCourseProgram = {
  id: string;
  slug: string;
  offeringSlug: string | null;
  title: string;
  level: string;
  track: string;
  minAge: number | null;
  maxAge: number | null;
  blurb: string;
  image: string;
  startDate: string | null;
  endDate: string | null;
  meetingPattern: string | null;
  meetingTime: string | null;
  timezone: string | null;
  learnMoreHref: string | null;
  detailPath: string;
  enrollHref: string;
  cardBadgeLabel: string;
  sortOrder: number;
  featured: boolean;
};

type ProgramOfferingRow = {
  id: string | null;
  slug: string | null;
  display_dates: string | null;
  start_date: string | null;
  end_date: string | null;
  meeting_pattern: string | null;
  meeting_time: string | null;
  timezone: string | null;
  duration_minutes: number | null;
  sessions_per_week: number | null;
  total_sessions: number | null;
  capacity: number | null;
  seats_remaining: number | null;
  registration_deadline: string | null;
  status_label: string | null;
  visibility: string | null;
  featured: boolean | null;
  sort_order: number | null;
  created_at: string | null;
  updated_at: string | null;
};

type ProgramRow = {
  id: string | null;
  slug: string | null;
  title: string | null;
  page_title: string | null;
  program_type: string | null;
  topic: string | null;
  level: string | null;
  min_age: number | null;
  max_age: number | null;
  age_range: string | null;
  track_label: string | null;
  summary: string | null;
  description: string | null;
  bullets: unknown;
  outcome: string | null;
  format: string | null;
  image: string | null;
  hero_image: string | null;
  register_url: string | null;
  learn_more_href: string | null;
  enroll_href: string | null;
  detail_path: string | null;
  hero_badge_label: string | null;
  card_badge_label: string | null;
  back_href: string | null;
  featured: boolean | null;
  sort_order: number | null;
  status: string | null;
  created_at: string | null;
  updated_at: string | null;
  program_offerings?: ProgramOfferingRow[] | null;
};

function toFiniteInteger(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.trunc(value);
  }

  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return Math.trunc(parsed);
    }
  }

  return null;
}

function buildAgeRangeValue(minAge: number | null | undefined, maxAge: number | null | undefined) {
  if (minAge !== null && minAge !== undefined && maxAge !== null && maxAge !== undefined) {
    return minAge === maxAge ? `${minAge}` : `${minAge}-${maxAge}`;
  }

  if (minAge !== null && minAge !== undefined) {
    return `${minAge}+`;
  }

  if (maxAge !== null && maxAge !== undefined) {
    return `up to ${maxAge}`;
  }

  return "";
}

export function buildAgesLabel(
  minAge: number | null | undefined,
  maxAge: number | null | undefined,
  fallback: string | null | undefined = null,
) {
  const computed = buildAgeRangeValue(minAge, maxAge);
  if (computed) {
    return `Ages ${computed}`;
  }

  const normalizedFallback = normalizeText(fallback);
  if (!normalizedFallback) {
    return "Ages TBD";
  }

  return /^ages\b/i.test(normalizedFallback) ? normalizedFallback : `Ages ${normalizedFallback}`;
}

export type ProgramsContent = {
  freeSessions: FreeSessionProgram[];
  paidCourses: PaidCourseProgram[];
};

export type SummerScheduleEntry = {
  id: string;
  title: string;
  type: "Free" | "Cohort";
  badgeMonth: string;
  badgeDay: string;
  ages: string;
  dates: string;
  time: string;
  format: string;
  actionHref: string;
  actionLabel: string;
  actionExternal: boolean;
  startDate: string;
};

export type SummerScheduleMonth = {
  id: string;
  label: string;
  entries: SummerScheduleEntry[];
};

export type SummerSchedulePreviewRow = {
  id: string;
  day: string;
  title: string;
  meta: string;
};

export type SummerScheduleContent = {
  months: SummerScheduleMonth[];
  previewRows: SummerSchedulePreviewRow[];
};

export type SitemapOfferingEntry = {
  path: string;
  updatedAt: string | null;
  programType: "free" | "cohort";
};

function buildRequestInfoHref(programTitle: string) {
  return `/request-info?program=${encodeURIComponent(programTitle)}`;
}

function normalizeText(value: string | null | undefined) {
  const normalized = value?.trim();
  return normalized ? normalized : null;
}

function toStringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function parseDateValue(value: string | null | undefined) {
  if (!value) {
    return null;
  }

  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return Number.isNaN(timestamp) ? null : timestamp;
}

function getTodayDateKey(timeZone = "America/New_York") {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  return year && month && day ? `${year}-${month}-${day}` : new Date().toISOString().slice(0, 10);
}

function createCalendarDate(value: string) {
  const [year, month, day] = value.split("-").map((part) => Number.parseInt(part, 10));
  return new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(createCalendarDate(value));
}

function formatOfferingDates(offering: ProgramOfferingRow | null) {
  if (!offering) {
    return "Date TBD";
  }

  const displayDates = normalizeText(offering.display_dates);

  if (displayDates) {
    return displayDates;
  }

  const startDate = normalizeText(offering.start_date);
  const endDate = normalizeText(offering.end_date);

  if (startDate && endDate) {
    return `${formatDate(startDate)} - ${formatDate(endDate)}`;
  }

  if (startDate) {
    return formatDate(startDate);
  }

  if (endDate) {
    return formatDate(endDate);
  }

  return "Date TBD";
}

function compareOfferings(left: ProgramOfferingRow, right: ProgramOfferingRow) {
  const leftFeatured = left.featured ? 1 : 0;
  const rightFeatured = right.featured ? 1 : 0;

  if (leftFeatured !== rightFeatured) {
    return rightFeatured - leftFeatured;
  }

  const leftSort = left.sort_order ?? 0;
  const rightSort = right.sort_order ?? 0;

  if (leftSort !== rightSort) {
    return leftSort - rightSort;
  }

  const leftStart = left.start_date ? new Date(left.start_date).getTime() : Number.MAX_SAFE_INTEGER;
  const rightStart = right.start_date ? new Date(right.start_date).getTime() : Number.MAX_SAFE_INTEGER;

  if (leftStart !== rightStart) {
    return leftStart - rightStart;
  }

  return (left.created_at || "").localeCompare(right.created_at || "");
}

function isActiveOffering(offering: ProgramOfferingRow, todayDateKey: string) {
  const endDate = normalizeText(offering.end_date);
  const startDate = normalizeText(offering.start_date);

  if (endDate) {
    return endDate >= todayDateKey;
  }

  if (startDate) {
    return startDate >= todayDateKey;
  }

  return false;
}

function getVisibleOfferings(program: ProgramRow, options?: { activeOnly?: boolean }) {
  const offerings = Array.isArray(program.program_offerings) ? program.program_offerings : [];
  const todayDateKey = options?.activeOnly ? getTodayDateKey() : null;

  return offerings
    .filter((offering) => {
      if ((offering.visibility || "public") !== "public") {
        return false;
      }

      if (!todayDateKey) {
        return true;
      }

      return isActiveOffering(offering, todayDateKey);
    })
    .sort(compareOfferings);
}

function getPrimaryOffering(program: ProgramRow, options?: { activeOnly?: boolean }) {
  return getVisibleOfferings(program, options)[0] ?? null;
}

function buildFreeSessionDetailPath(programSlug: string, offering: ProgramOfferingRow | null) {
  const offeringSlug = normalizeText(offering?.slug);
  return offeringSlug ? `/courses/free/${programSlug}/${offeringSlug}` : `/courses/free/${programSlug}`;
}

function buildCohortDetailPath(programSlug: string, offering: ProgramOfferingRow | null) {
  const offeringSlug = normalizeText(offering?.slug);
  return offeringSlug ? `/courses/${programSlug}/${offeringSlug}` : `/courses`;
}

function comparePrograms<T extends { sortOrder: number; title: string }>(left: T, right: T) {
  if (left.sortOrder !== right.sortOrder) {
    return left.sortOrder - right.sortOrder;
  }

  return left.title.localeCompare(right.title);
}

function mapFreeSession(program: ProgramRow, selectedOffering?: ProgramOfferingRow | null): FreeSessionProgram | null {
  const title = normalizeText(program.title);
  const slug = normalizeText(program.slug);

  if (!title || !slug) {
    return null;
  }

  const offering = selectedOffering ?? getPrimaryOffering(program, { activeOnly: true });

  if (!offering) {
    return null;
  }

  const minAge = toFiniteInteger(program.min_age);
  const maxAge = toFiniteInteger(program.max_age);

  return {
    id: program.id || `program-${slug}`,
    slug,
    offeringSlug: normalizeText(offering?.slug),
    title,
    pageTitle: normalizeText(program.page_title) || title,
    level: normalizeText(program.level) || "Beginner",
    image: normalizeText(program.image) || "/logo.png",
    description: normalizeText(program.description) || normalizeText(program.summary) || "",
    bullets: toStringArray(program.bullets),
    sessionDates: formatOfferingDates(offering),
    startDate: normalizeText(offering?.start_date),
    endDate: normalizeText(offering?.end_date),
    meetingTime: normalizeText(offering?.meeting_time),
    timezone: normalizeText(offering?.timezone) || "America/New_York",
    format: normalizeText(program.format) || "Live Online",
    minAge,
    maxAge,
    ageRange: buildAgeRangeValue(minAge, maxAge) || normalizeText(program.age_range) || normalizeText(program.track_label) || "",
    detailPath: buildFreeSessionDetailPath(slug, offering),
    registerUrl: normalizeText(program.register_url) || buildRequestInfoHref(title),
    enrollHref: normalizeText(program.enroll_href) || buildRequestInfoHref(title),
    heroBadgeLabel: program.hero_badge_label === null ? null : normalizeText(program.hero_badge_label),
    cardBadgeLabel: normalizeText(program.card_badge_label) || "Free Session",
    sortOrder: program.sort_order ?? 0,
    featured: program.featured ?? false,
    backHref: program.back_href === null ? null : normalizeText(program.back_href),
  } satisfies FreeSessionProgram;
}

function mapPaidCourse(program: ProgramRow, selectedOffering?: ProgramOfferingRow | null): PaidCourseProgram | null {
  const title = normalizeText(program.title);
  const slug = normalizeText(program.slug);

  if (!title || !slug) {
    return null;
  }

  const offering = selectedOffering ?? getPrimaryOffering(program, { activeOnly: true });

  if (!offering) {
    return null;
  }

  const minAge = toFiniteInteger(program.min_age);
  const maxAge = toFiniteInteger(program.max_age);

  return {
    id: program.id || `program-${slug}`,
    slug,
    offeringSlug: normalizeText(offering?.slug),
    title,
    level: normalizeText(program.level) || "Beginner",
    minAge,
    maxAge,
    track: normalizeText(program.track_label) || normalizeText(program.age_range) || "",
    blurb: normalizeText(program.summary) || normalizeText(program.description) || "",
    image: normalizeText(program.image) || "/logo.png",
    startDate: normalizeText(offering?.start_date),
    endDate: normalizeText(offering?.end_date),
    meetingPattern: normalizeText(offering?.meeting_pattern),
    meetingTime: normalizeText(offering?.meeting_time),
    timezone: normalizeText(offering?.timezone) || "America/New_York",
    learnMoreHref: normalizeText(program.learn_more_href),
    detailPath: buildCohortDetailPath(slug, offering),
    enrollHref: normalizeText(program.enroll_href) || buildRequestInfoHref(title),
    cardBadgeLabel: normalizeText(program.card_badge_label) || "Cohort",
    sortOrder: program.sort_order ?? 0,
    featured: program.featured ?? false,
  } satisfies PaidCourseProgram;
}

function isExternalUrl(value: string | null | undefined) {
  return !!value && /^https?:\/\//i.test(value);
}

function formatTimezoneLabel(value: string | null | undefined) {
  switch (value) {
    case "America/New_York":
      return "ET";
    case "America/Chicago":
      return "CT";
    case "America/Denver":
      return "MT";
    case "America/Los_Angeles":
      return "PT";
    default:
      return normalizeText(value);
  }
}

function formatSummerTime(offering: ProgramOfferingRow, program: ProgramRow) {
  const meetingPattern = normalizeText(offering.meeting_pattern);
  const meetingTime = normalizeText(offering.meeting_time);
  const timezone = formatTimezoneLabel(offering.timezone);

  if (meetingPattern && meetingTime && timezone && !meetingTime.includes(timezone)) {
    return `${meetingPattern} - ${meetingTime} ${timezone}`;
  }

  if (meetingPattern && meetingTime) {
    return `${meetingPattern} - ${meetingTime}`;
  }

  if (meetingTime && timezone && !meetingTime.includes(timezone)) {
    return `${meetingTime} ${timezone}`;
  }

  if (meetingTime) {
    return meetingTime;
  }

  if (meetingPattern) {
    return meetingPattern;
  }

  return normalizeText(program.format) || "Live Online";
}

function formatMonthBadge(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
  }).format(createCalendarDate(value));
}

function formatDayBadge(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
  }).format(createCalendarDate(value));
}

function formatMonthId(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
  })
    .format(createCalendarDate(value))
    .toLowerCase();
}

function formatMonthLabel(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(createCalendarDate(value));
}

function buildSummerEntry(program: ProgramRow, offering: ProgramOfferingRow): SummerScheduleEntry | null {
  const title = normalizeText(program.title);
  const slug = normalizeText(program.slug);
  const startDate = normalizeText(offering.start_date);

  if (!title || !slug || !startDate) {
    return null;
  }

  const learnMoreHref = normalizeText(program.learn_more_href);
  const enrollHref = normalizeText(program.enroll_href);
  const registerUrl = normalizeText(program.register_url);

  let actionHref = buildRequestInfoHref(title);
  let actionLabel = "Request Info";

  if (program.program_type === "free_session") {
    actionHref = buildFreeSessionDetailPath(slug, offering);
    actionLabel = "Learn More";
  } else if (learnMoreHref) {
    actionHref = learnMoreHref;
    actionLabel = "Learn More";
  } else if (program.program_type === "cohort") {
    actionHref = buildCohortDetailPath(slug, offering);
    actionLabel = "Learn More";
  } else if (program.program_type === "free_session" && registerUrl) {
    actionHref = registerUrl;
    actionLabel = "Register";
  } else if (enrollHref) {
    actionHref = enrollHref;
    actionLabel = "Enroll Now";
  }

  return {
    id: offering.id || `${slug}-${startDate}`,
    title,
    type: program.program_type === "free_session" ? "Free" : "Cohort",
    badgeMonth: formatMonthBadge(startDate),
    badgeDay: formatDayBadge(startDate),
    ages: buildAgesLabel(program.min_age, program.max_age, normalizeText(program.age_range) || normalizeText(program.track_label)),
    dates: formatOfferingDates(offering),
    time: formatSummerTime(offering, program),
    format: normalizeText(program.format) || "Live Online",
    actionHref,
    actionLabel,
    actionExternal: isExternalUrl(actionHref),
    startDate,
  } satisfies SummerScheduleEntry;
}

function buildPreviewMeta(entry: SummerScheduleEntry, offering: ProgramOfferingRow) {
  const parts: string[] = [entry.type];
  const meetingPattern = normalizeText(offering.meeting_pattern);
  const meetingTime = normalizeText(offering.meeting_time);
  const timezone = formatTimezoneLabel(offering.timezone);

  if (meetingPattern) {
    parts.push(meetingPattern);
  }

  if (meetingTime) {
    parts.push(timezone && !meetingTime.includes(timezone) ? `${meetingTime} ${timezone}` : meetingTime);
  }

  return parts.join(" - ");
}

function buildSummerPreviewRow(offering: ProgramOfferingRow, entry: SummerScheduleEntry): SummerSchedulePreviewRow {
  return {
    id: entry.id,
    day: `${entry.badgeMonth} ${entry.badgeDay}`,
    title: entry.title,
    meta: buildPreviewMeta(entry, offering),
  } satisfies SummerSchedulePreviewRow;
}

function overlapsSummer(offering: ProgramOfferingRow, year: number) {
  const summerStart = Date.UTC(year, 5, 1);
  const summerEnd = Date.UTC(year, 7, 31, 23, 59, 59, 999);

  const start = parseDateValue(offering.start_date);
  const end = parseDateValue(offering.end_date) ?? start;

  if (!start && !end) {
    return false;
  }

  const effectiveStart = start ?? end ?? summerEnd + 1;
  const effectiveEnd = end ?? start ?? summerStart - 1;

  return effectiveStart <= summerEnd && effectiveEnd >= summerStart;
}

async function fetchPublishedProgramRows(client: SupabaseClient) {
  const { data, error } = await client
    .from("programs")
    .select("*, program_offerings(*)")
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error) {
    return [];
  }

  return (data ?? []) as ProgramRow[];
}

async function fetchSupabasePrograms(client: SupabaseClient): Promise<ProgramsContent> {
  const rows = await fetchPublishedProgramRows(client);
  const freeSessions = rows
    .filter((row) => row.program_type === "free_session")
    .map((row) => mapFreeSession(row))
    .filter((row): row is FreeSessionProgram => !!row)
    .sort(comparePrograms);

  const paidCourses = rows
    .filter((row) => row.program_type === "cohort")
    .map((row) => mapPaidCourse(row))
    .filter((row): row is PaidCourseProgram => !!row)
    .sort(comparePrograms);

  return {
    freeSessions,
    paidCourses,
  };
}

export async function getProgramsContent(): Promise<ProgramsContent> {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return {
      freeSessions: [],
      paidCourses: [],
    };
  }

  return fetchSupabasePrograms(supabase);
}

export async function getSummerScheduleContent(year: number): Promise<SummerScheduleContent> {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return {
      months: [],
      previewRows: [],
    };
  }

  const rows = await fetchPublishedProgramRows(supabase);
  const entriesWithOffering = rows
    .flatMap((program) =>
      getVisibleOfferings(program)
        .filter((offering) => overlapsSummer(offering, year))
        .map((offering) => {
          const entry = buildSummerEntry(program, offering);
          return entry ? { program, entry, offering } : null;
        })
        .filter((item): item is { program: ProgramRow; entry: SummerScheduleEntry; offering: ProgramOfferingRow } => !!item)
    )
    .sort((left, right) => {
      const leftStart = parseDateValue(left.entry.startDate) ?? Number.MAX_SAFE_INTEGER;
      const rightStart = parseDateValue(right.entry.startDate) ?? Number.MAX_SAFE_INTEGER;

      if (leftStart !== rightStart) {
        return leftStart - rightStart;
      }

      return left.entry.title.localeCompare(right.entry.title);
    });

  const monthMap = new Map<string, SummerScheduleMonth>();

  for (const item of entriesWithOffering) {
    const monthId = formatMonthId(item.entry.startDate);
    const existingMonth = monthMap.get(monthId);

    if (existingMonth) {
      existingMonth.entries.push(item.entry);
      continue;
    }

    monthMap.set(monthId, {
      id: monthId,
      label: formatMonthLabel(item.entry.startDate),
      entries: [item.entry],
    });
  }

  return {
    months: Array.from(monthMap.values()),
    previewRows: entriesWithOffering.slice(0, 4).map((item) => buildSummerPreviewRow(item.offering, item.entry)),
  };
}

export async function getFreeSessionBySlug(slug: string) {
  const { freeSessions } = await getProgramsContent();
  return freeSessions.find((session) => session.slug === slug) ?? null;
}

export async function getPaidCourseBySlug(slug: string) {
  const { paidCourses } = await getProgramsContent();
  return paidCourses.find((course) => course.slug === slug) ?? null;
}

export async function getFreeSessionByOfferingSlug(programSlug: string, offeringSlug: string) {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return null;
  }

  const rows = await fetchPublishedProgramRows(supabase);
  const program = rows.find(
    (item) => item.program_type === "free_session" && normalizeText(item.slug) === programSlug,
  );

  if (!program) {
    return null;
  }

  const offering = getVisibleOfferings(program, { activeOnly: true }).find(
    (item) => normalizeText(item.slug) === offeringSlug,
  );

  if (!offering) {
    return null;
  }

  return mapFreeSession(program, offering);
}

export async function getPaidCourseByOfferingSlug(programSlug: string, offeringSlug: string) {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return null;
  }

  const rows = await fetchPublishedProgramRows(supabase);
  const program = rows.find(
    (item) => item.program_type === "cohort" && normalizeText(item.slug) === programSlug,
  );

  if (!program) {
    return null;
  }

  const offering = getVisibleOfferings(program, { activeOnly: true }).find(
    (item) => normalizeText(item.slug) === offeringSlug,
  );

  if (!offering) {
    return null;
  }

  return mapPaidCourse(program, offering);
}

export async function getRequestInfoProgramGroups() {
  const { freeSessions, paidCourses } = await getProgramsContent();

  return {
    freeSessionTitles: freeSessions.map((session) => session.title),
    paidCourseTitles: paidCourses.map((course) => course.title),
    generalOptions: ["Summer Schedule 2026", "Free Sessions", "All Courses", "Not sure yet"],
  };
}

export async function getAllSitemapOfferingEntries(): Promise<SitemapOfferingEntry[]> {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return [];
  }

  const rows = await fetchPublishedProgramRows(supabase);
  const entries = rows.flatMap((program) => {
    const programSlug = normalizeText(program.slug);

    if (!programSlug) {
      return [];
    }

    return getVisibleOfferings(program, { activeOnly: true })
      .map((offering) => {
        const offeringSlug = normalizeText(offering.slug);

        if (!offeringSlug) {
          return null;
        }

        if (program.program_type === "free_session") {
          return {
            path: buildFreeSessionDetailPath(programSlug, offering),
            updatedAt: normalizeText(offering.updated_at) || normalizeText(program.updated_at),
            programType: "free" as const,
          };
        }

        if (program.program_type === "cohort") {
          return {
            path: buildCohortDetailPath(programSlug, offering),
            updatedAt: normalizeText(offering.updated_at) || normalizeText(program.updated_at),
            programType: "cohort" as const,
          };
        }

        return null;
      })
      .filter((item): item is SitemapOfferingEntry => !!item);
  });

  const unique = new Map<string, SitemapOfferingEntry>();

  for (const entry of entries) {
    const existing = unique.get(entry.path);

    if (!existing) {
      unique.set(entry.path, entry);
      continue;
    }

    const existingTime = existing.updatedAt ? Date.parse(existing.updatedAt) : 0;
    const nextTime = entry.updatedAt ? Date.parse(entry.updatedAt) : 0;

    if (nextTime > existingTime) {
      unique.set(entry.path, entry);
    }
  }

  return Array.from(unique.values());
}

