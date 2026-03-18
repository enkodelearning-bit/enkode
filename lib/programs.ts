import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseAdminClient } from "./supabase-admin";

export type FreeSessionProgram = {
  id: string;
  slug: string;
  title: string;
  pageTitle: string;
  level: string;
  image: string;
  description: string;
  bullets: string[];
  sessionDates: string;
  format: string;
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
  title: string;
  level: string;
  track: string;
  blurb: string;
  image: string;
  learnMoreHref: string | null;
  enrollHref: string;
  cardBadgeLabel: string;
  sortOrder: number;
  featured: boolean;
};

type FreeSessionRow = {
  id: string | null;
  slug: string | null;
  title: string | null;
  page_title: string | null;
  level: string | null;
  image: string | null;
  description: string | null;
  bullets: unknown;
  session_dates: string | null;
  format: string | null;
  age_range: string | null;
  detail_path: string | null;
  register_url: string | null;
  enroll_href: string | null;
  hero_badge_label: string | null;
  card_badge_label: string | null;
  sort_order: number | null;
  featured: boolean | null;
  back_href: string | null;
  status: string | null;
};

type PaidCourseRow = {
  id: string | null;
  slug: string | null;
  title: string | null;
  level: string | null;
  track: string | null;
  blurb: string | null;
  image: string | null;
  learn_more_href: string | null;
  enroll_href: string | null;
  card_badge_label: string | null;
  sort_order: number | null;
  featured: boolean | null;
  status: string | null;
};

export type ProgramsContent = {
  freeSessions: FreeSessionProgram[];
  paidCourses: PaidCourseProgram[];
};

function buildRequestInfoHref(programTitle: string) {
  return `/request-info?program=${encodeURIComponent(programTitle)}`;
}

const FALLBACK_FREE_SESSIONS: FreeSessionProgram[] = [
  {
    id: "free-python",
    slug: "python",
    title: "Intro to Python",
    pageTitle: "Free Python Programming Discovery Class (Ages 12-16)",
    level: "Beginner",
    image: "/class-python.svg",
    description:
      "A beginner-friendly discovery class where students learn how computers follow instructions using Python, one of the world's most popular programming languages.",
    bullets: [
      "Live instructor-led session with real-time help",
      "Beginner-friendly coding with no prior experience needed",
      "Logic and problem-solving skills for how computers think",
      "Write and run simple Python programs",
    ],
    sessionDates: "February 21, 2026",
    format: "Live, small-group instruction",
    ageRange: "12-16",
    detailPath: "/courses/free/python",
    registerUrl: "https://forms.gle/gCExxasQPgN2SvSE9",
    enrollHref: buildRequestInfoHref("Intro to Python"),
    heroBadgeLabel: "Free Discovery Class",
    cardBadgeLabel: "Free Session",
    sortOrder: 1,
    featured: true,
    backHref: "/",
  },
  {
    id: "free-blender",
    slug: "blender",
    title: "Animation - Blender",
    pageTitle: "Free Animation and 3D Design Discovery Class (Ages 12-16)",
    level: "Beginner",
    image: "/class-blender.svg",
    description:
      "A fun, beginner-friendly class where students explore the world of 3D animation using Blender. Kids will learn how animated movies and games are made by creating simple 3D objects and animations.",
    bullets: [
      "Live instructor-led session with step-by-step guidance",
      "Beginner-friendly introduction to Blender",
      "Hands-on 3D creation in real time",
      "Creative confidence from turning ideas into visuals",
    ],
    sessionDates: "February 7, 2026",
    format: "Live, small-group instruction",
    ageRange: "12-16",
    detailPath: "/courses/free/blender",
    registerUrl: "https://forms.gle/gCExxasQPgN2SvSE9",
    enrollHref: buildRequestInfoHref("Animation - Blender"),
    heroBadgeLabel: "Free Discovery Class",
    cardBadgeLabel: "Free Session",
    sortOrder: 2,
    featured: true,
    backHref: "/",
  },
  {
    id: "free-mysql",
    slug: "mysql",
    title: "Database - MySQL",
    pageTitle: "Free Database and MySQL Discovery Class (Ages 12-18)",
    level: "Beginner",
    image: "/class-mysql.svg",
    description:
      "A beginner-friendly discovery class that introduces students to how data is stored, organized, and retrieved using databases. Kids will explore MySQL and learn how apps store information behind the scenes.",
    bullets: [
      "Live instructor-led session with real-world examples",
      "Beginner-friendly databases with no prior coding experience",
      "Hands-on querying to search and filter data",
      "Understand how modern apps manage user data",
    ],
    sessionDates: "February 14, 2026",
    format: "Live, small-group instruction",
    ageRange: "12-18",
    detailPath: "/courses/free/mysql",
    registerUrl: "https://forms.gle/gCExxasQPgN2SvSE9",
    enrollHref: buildRequestInfoHref("Database - MySQL"),
    heroBadgeLabel: "Free Discovery Class",
    cardBadgeLabel: "Free Session",
    sortOrder: 3,
    featured: true,
    backHref: "/",
  },
  {
    id: "free-robotics",
    slug: "robotics",
    title: "Robotics Discovery",
    pageTitle: "Free Robotics Discovery Class (Ages 10-13)",
    level: "Beginner",
    image: "/class-python.svg",
    description:
      "A beginner-friendly discovery class for kids aged 10-13. Students get hands-on experience building simple robots, learning basic logic, and experimenting with sensors to spark curiosity and confidence.",
    bullets: [
      "Live instructor-led session with real-time guidance",
      "Small groups so every child participates",
      "Beginner-friendly with no prior experience required",
      "Hands-on projects on Tinkercad to take home and share",
    ],
    sessionDates: "February 7 and 14, 2026",
    format: "Live, small-group instruction",
    ageRange: "10-13",
    detailPath: "/courses/free/robotics",
    registerUrl: "https://forms.gle/bLbPfjxaY8HL7WeTA",
    enrollHref: buildRequestInfoHref("Robotics Discovery"),
    heroBadgeLabel: null,
    cardBadgeLabel: "Free Session",
    sortOrder: 4,
    featured: false,
    backHref: null,
  },
];

const FALLBACK_PAID_COURSES: PaidCourseProgram[] = [
  {
    id: "paid-python-problem-solving",
    slug: "python-problem-solving-cohort",
    title: "Python + Problem Solving Cohort",
    level: "Beginner -> Intermediate",
    track: "Ages 10-14",
    blurb: "Build logic, Python fundamentals, and your first real apps.",
    image: "/paid-1.svg",
    learnMoreHref: null,
    enrollHref: buildRequestInfoHref("Python + Problem Solving Cohort"),
    cardBadgeLabel: "Paid Cohort",
    sortOrder: 1,
    featured: true,
  },
  {
    id: "paid-robotics-foundations",
    slug: "robotics-foundations-cohort",
    title: "Robotics Foundations Cohort",
    level: "Beginner",
    track: "Ages 9-12",
    blurb: "Hands-on robotics with sensors, motion, and core engineering logic.",
    image: "/paid-2.svg",
    learnMoreHref: null,
    enrollHref: buildRequestInfoHref("Robotics Foundations Cohort"),
    cardBadgeLabel: "Paid Cohort",
    sortOrder: 2,
    featured: true,
  },
  {
    id: "paid-database-builders",
    slug: "database-builders-cohort",
    title: "Database Builders Cohort",
    level: "Beginner -> Intermediate",
    track: "Ages 12-16",
    blurb: "Design data models and ship real apps with structured data.",
    image: "/paid-3.svg",
    learnMoreHref: null,
    enrollHref: buildRequestInfoHref("Database Builders Cohort"),
    cardBadgeLabel: "Paid Cohort",
    sortOrder: 3,
    featured: true,
  },
];

function sortByOrder<T extends { sortOrder: number; title: string }>(items: T[]) {
  return [...items].sort((left, right) => {
    if (left.sortOrder !== right.sortOrder) {
      return left.sortOrder - right.sortOrder;
    }

    return left.title.localeCompare(right.title);
  });
}

function toStringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function mergeFreeSession(row: FreeSessionRow) {
  const fallback = row.slug ? FALLBACK_FREE_SESSIONS.find((item) => item.slug === row.slug) : undefined;

  const title = row.title?.trim() || fallback?.title;
  const slug = row.slug?.trim() || fallback?.slug;

  if (!title || !slug) {
    return null;
  }

  return {
    id: row.id || fallback?.id || `free-${slug}`,
    slug,
    title,
    pageTitle: row.page_title?.trim() || fallback?.pageTitle || title,
    level: row.level?.trim() || fallback?.level || "Beginner",
    image: row.image?.trim() || fallback?.image || "/class-python.svg",
    description: row.description?.trim() || fallback?.description || "",
    bullets: toStringArray(row.bullets).length ? toStringArray(row.bullets) : fallback?.bullets || [],
    sessionDates: row.session_dates?.trim() || fallback?.sessionDates || "",
    format: row.format?.trim() || fallback?.format || "Live, small-group instruction",
    ageRange: row.age_range?.trim() || fallback?.ageRange || "",
    detailPath: row.detail_path?.trim() || fallback?.detailPath || `/courses/free/${slug}`,
    registerUrl: row.register_url?.trim() || fallback?.registerUrl || "",
    enrollHref: row.enroll_href?.trim() || fallback?.enrollHref || buildRequestInfoHref(title),
    heroBadgeLabel:
      row.hero_badge_label === null || row.hero_badge_label === undefined
        ? (fallback?.heroBadgeLabel ?? null)
        : row.hero_badge_label,
    cardBadgeLabel: row.card_badge_label?.trim() || fallback?.cardBadgeLabel || "Free Session",
    sortOrder: row.sort_order ?? fallback?.sortOrder ?? 0,
    featured: row.featured ?? fallback?.featured ?? false,
    backHref: row.back_href === undefined ? (fallback?.backHref ?? null) : row.back_href,
  } satisfies FreeSessionProgram;
}

function mergePaidCourse(row: PaidCourseRow) {
  const fallback = row.slug ? FALLBACK_PAID_COURSES.find((item) => item.slug === row.slug) : undefined;

  const title = row.title?.trim() || fallback?.title;
  const slug = row.slug?.trim() || fallback?.slug;

  if (!title || !slug) {
    return null;
  }

  return {
    id: row.id || fallback?.id || `paid-${slug}`,
    slug,
    title,
    level: row.level?.trim() || fallback?.level || "Beginner",
    track: row.track?.trim() || fallback?.track || "",
    blurb: row.blurb?.trim() || fallback?.blurb || "",
    image: row.image?.trim() || fallback?.image || "/paid-1.svg",
    learnMoreHref:
      row.learn_more_href === undefined ? (fallback?.learnMoreHref ?? null) : row.learn_more_href,
    enrollHref: row.enroll_href?.trim() || fallback?.enrollHref || buildRequestInfoHref(title),
    cardBadgeLabel: row.card_badge_label?.trim() || fallback?.cardBadgeLabel || "Paid Cohort",
    sortOrder: row.sort_order ?? fallback?.sortOrder ?? 0,
    featured: row.featured ?? fallback?.featured ?? false,
  } satisfies PaidCourseProgram;
}

async function fetchSupabasePrograms(client: SupabaseClient): Promise<ProgramsContent | null> {
  const [{ data: freeSessionRows, error: freeSessionError }, { data: paidCourseRows, error: paidCourseError }] =
    await Promise.all([
      client
        .from("free_sessions")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      client
        .from("courses")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
    ]);

  if (freeSessionError || paidCourseError) {
    return null;
  }

  const freeSessions = (freeSessionRows ?? [])
    .map((row) => mergeFreeSession(row as FreeSessionRow))
    .filter((row): row is FreeSessionProgram => !!row);
  const paidCourses = (paidCourseRows ?? [])
    .map((row) => mergePaidCourse(row as PaidCourseRow))
    .filter((row): row is PaidCourseProgram => !!row);

  return {
    freeSessions: freeSessions.length ? sortByOrder(freeSessions) : FALLBACK_FREE_SESSIONS,
    paidCourses: paidCourses.length ? sortByOrder(paidCourses) : FALLBACK_PAID_COURSES,
  };
}

export async function getProgramsContent(): Promise<ProgramsContent> {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return {
      freeSessions: FALLBACK_FREE_SESSIONS,
      paidCourses: FALLBACK_PAID_COURSES,
    };
  }

  const supabasePrograms = await fetchSupabasePrograms(supabase);

  if (!supabasePrograms) {
    return {
      freeSessions: FALLBACK_FREE_SESSIONS,
      paidCourses: FALLBACK_PAID_COURSES,
    };
  }

  return supabasePrograms;
}

export async function getFreeSessionBySlug(slug: string) {
  const { freeSessions } = await getProgramsContent();
  return freeSessions.find((session) => session.slug === slug) ?? null;
}

export async function getPaidCourseBySlug(slug: string) {
  const { paidCourses } = await getProgramsContent();
  return paidCourses.find((course) => course.slug === slug) ?? null;
}

export async function getRequestInfoProgramGroups() {
  const { freeSessions, paidCourses } = await getProgramsContent();

  return {
    freeSessionTitles: freeSessions.map((session) => session.title),
    paidCourseTitles: paidCourses.map((course) => course.title),
    generalOptions: ["Free Sessions", "All Courses", "Not sure yet"],
  };
}
