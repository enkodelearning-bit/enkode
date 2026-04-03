import { buildAgesLabel, type FreeSessionProgram, type PaidCourseProgram } from "./programs";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const MONTHS_SHORT = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

function buildMonthRegex() {
  return new RegExp(`\\b(${MONTHS.join("|")})\\b`, "i");
}

function appendQueryParam(href: string, key: string, value: string) {
  const separator = href.includes("?") ? "&" : "?";
  return `${href}${separator}${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
}

export function inferProgramTopic(label: string) {
  const value = label.toLowerCase();

  if (value.includes("robotics")) {
    return "Robotics";
  }

  if (value.includes("blender") || value.includes("animation") || value.includes("3d")) {
    return "Creative Tech";
  }

  if (value.includes("mysql") || value.includes("database") || value.includes("data")) {
    return "Data";
  }

  if (value.includes("python")) {
    return "Programming";
  }

  return "Coding";
}

export function getFirstSessionDate(sessionDates: string) {
  if (!sessionDates) {
    return null;
  }

  const monthMatch = sessionDates.match(buildMonthRegex());
  const yearMatch = sessionDates.match(/\b(20\d{2})\b/);

  if (!monthMatch || !yearMatch) {
    return null;
  }

  const monthIndex = MONTHS.findIndex(
    (month) => month.toLowerCase() === monthMatch[1].toLowerCase(),
  );

  if (monthIndex < 0) {
    return null;
  }

  const year = Number(yearMatch[1]);
  const monthStart = monthMatch.index ?? 0;
  const yearStart = yearMatch.index ?? sessionDates.length;
  const dayCandidates = sessionDates
    .slice(monthStart + monthMatch[1].length, yearStart)
    .match(/\d{1,2}/g)
    ?.map((value) => Number(value))
    .filter((value) => value >= 1 && value <= 31);

  if (!dayCandidates?.length) {
    return null;
  }

  return new Date(year, monthIndex, Math.min(...dayCandidates));
}

export type FreeSessionListItem = FreeSessionProgram & {
  firstDate: Date | null;
  monthShort: string;
  dayLabel: string;
  monthKey: string;
  monthLabel: string;
  topic: string;
};

export function decorateFreeSessions(freeSessions: FreeSessionProgram[] = []): FreeSessionListItem[] {
  return [...freeSessions]
    .map((session) => {
      const firstDate = getFirstSessionDate(session.sessionDates);

      return {
        ...session,
        firstDate,
        monthShort: firstDate ? MONTHS_SHORT[firstDate.getMonth()] : "TBA",
        dayLabel: firstDate ? String(firstDate.getDate()) : "--",
        monthKey: firstDate
          ? `${firstDate.getFullYear()}-${String(firstDate.getMonth() + 1).padStart(2, "0")}`
          : "date-tba",
        monthLabel: firstDate ? `${MONTHS[firstDate.getMonth()]} ${firstDate.getFullYear()}` : "Date TBA",
        topic: inferProgramTopic(`${session.title} ${session.slug}`),
      };
    })
    .sort((left, right) => {
      if (left.firstDate && right.firstDate) {
        return left.firstDate.getTime() - right.firstDate.getTime();
      }

      if (left.firstDate && !right.firstDate) {
        return -1;
      }

      if (!left.firstDate && right.firstDate) {
        return 1;
      }

      return left.sortOrder - right.sortOrder;
    });
}

export type PaidCourseListItem = PaidCourseProgram & {
  topic: string;
};

export function decoratePaidCourses(paidCourses: PaidCourseProgram[] = []): PaidCourseListItem[] {
  return [...paidCourses]
    .map((course) => ({
      ...course,
      topic: inferProgramTopic(`${course.title} ${course.slug}`),
    }))
    .sort((left, right) => {
      if (left.sortOrder !== right.sortOrder) {
        return left.sortOrder - right.sortOrder;
      }

      return left.title.localeCompare(right.title);
    });
}

export type ProgramCatalogCardItem = {
  id: string;
  slug: string;
  type: "free" | "cohort";
  title: string;
  image: string;
  eyebrow?: string | null;
  description?: string | null;
  metaLine?: string | null;
  secondaryHref?: string | null;
  secondaryLabel?: string;
  secondaryExternal?: boolean;
  primaryHref: string;
  primaryLabel: string;
  primaryExternal?: boolean;
};

export function buildFreeSessionCardItems(
  freeSessions: FreeSessionProgram[] = [],
): ProgramCatalogCardItem[] {
  return decorateFreeSessions(freeSessions).map((session) => {
    const primaryHref = session.registerUrl || session.enrollHref;

    return {
      id: session.id,
      slug: session.slug,
      type: "free",
      title: session.title,
      image: session.image,
      eyebrow: buildAgesLabel(session.minAge, session.maxAge, session.ageRange),
      description: session.description,
      metaLine: `Next Session: ${session.sessionDates}`,
      secondaryHref: session.detailPath,
      secondaryLabel: "Learn More",
      secondaryExternal: false,
      primaryHref,
      primaryLabel: "Register",
      primaryExternal: /^https?:\/\//i.test(primaryHref),
    };
  });
}

export function buildPaidCourseCardItems(
  paidCourses: PaidCourseProgram[] = [],
): ProgramCatalogCardItem[] {
  return decoratePaidCourses(paidCourses).map((course) => ({
    id: course.id,
    slug: course.slug,
    type: "cohort",
    title: course.title,
    image: course.image,
    eyebrow: buildAgesLabel(course.minAge, course.maxAge, course.track),
    description: course.blurb,
    metaLine: `Level: ${course.level}`,
    secondaryHref:
      course.learnMoreHref || course.detailPath || appendQueryParam(course.enrollHref, "intent", "info"),
    secondaryLabel: course.learnMoreHref || course.detailPath ? "Learn More" : "Request Info",
    secondaryExternal: !!course.learnMoreHref && /^https?:\/\//i.test(course.learnMoreHref),
    primaryHref: course.enrollHref,
    primaryLabel: "Enroll Now",
    primaryExternal: false,
  }));
}

export function buildAllProgramCardItems(
  freeSessions: FreeSessionProgram[] = [],
  paidCourses: PaidCourseProgram[] = [],
): ProgramCatalogCardItem[] {
  return [...buildPaidCourseCardItems(paidCourses), ...buildFreeSessionCardItems(freeSessions)];
}

