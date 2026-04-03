function requiredText(value: unknown, field: string) {
  const normalized = typeof value === "string" ? value.trim() : "";

  if (!normalized) {
    throw new Error(`${field} is required.`);
  }

  return normalized;
}

function optionalText(value: unknown) {
  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.trim();
  return normalized ? normalized : null;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function requiredSlug(value: unknown, fallback: string) {
  const base = optionalText(value) || fallback;
  const slug = slugify(base);

  if (!slug) {
    throw new Error("Slug is required.");
  }

  return slug;
}

function parseBoolean(value: unknown) {
  return value === true || value === "true" || value === "on";
}

function parseSortOrder(value: unknown) {
  if (value === undefined || value === null || value === "") {
    return 0;
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    throw new Error("Sort order must be a number.");
  }

  return Math.trunc(parsed);
}

function parseStatus(value: unknown) {
  const normalized = optionalText(value) || "published";

  if (normalized !== "published" && normalized !== "draft" && normalized !== "archived") {
    throw new Error("Status must be published, draft, or archived.");
  }

  return normalized;
}

function parseVisibility(value: unknown) {
  const normalized = optionalText(value) || "public";

  if (normalized !== "public" && normalized !== "hidden") {
    throw new Error("Visibility must be public or hidden.");
  }

  return normalized;
}

function parseLines(value: unknown) {
  const normalized = typeof value === "string" ? value : "";

  return normalized
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseIntegerField(value: unknown, field: string) {
  if (value === undefined || value === null || value === "") {
    throw new Error(`${field} is required.`);
  }

  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    throw new Error(`${field} must be a number.`);
  }

  return Math.trunc(parsed);
}

function parseAgeBounds(payload: Record<string, unknown>) {
  const minAge = parseIntegerField(payload.minAge, "Min age");
  const maxAge = parseIntegerField(payload.maxAge, "Max age");

  if (minAge < 0 || maxAge < 0) {
    throw new Error("Min age and max age must be positive.");
  }

  if (maxAge < minAge) {
    throw new Error("Max age must be greater than or equal to min age.");
  }

  return {
    min_age: minAge,
    max_age: maxAge,
  };
}

function optionalDate(value: unknown) {
  const normalized = optionalText(value);

  if (!normalized) {
    return null;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    throw new Error("Dates must use YYYY-MM-DD format.");
  }

  return normalized;
}

function buildRequestInfoHref(title: string) {
  return `/request-info?program=${encodeURIComponent(title)}`;
}

function buildOfferingSlug(value: unknown, fallbackParts: Array<string | null | undefined>) {
  const explicit = optionalText(value);

  if (explicit) {
    return requiredSlug(explicit, explicit);
  }

  const fallback = fallbackParts.filter((part): part is string => !!part && !!part.trim()).join(" ");
  return requiredSlug(fallback, "offering");
}

function buildFreeSessionOffering(payload: Record<string, unknown>) {
  const displayDates = requiredText(payload.sessionDates, "Session dates");
  const startDate = optionalDate(payload.startDate);
  const endDate = optionalDate(payload.endDate);
  const meetingTime = optionalText(payload.meetingTime);

  return {
    slug: buildOfferingSlug(payload.offeringSlug, [startDate, endDate, meetingTime, displayDates]),
    display_dates: displayDates,
    start_date: startDate,
    end_date: endDate,
    meeting_pattern: null,
    meeting_time: meetingTime,
    timezone: optionalText(payload.timezone) || "America/New_York",
    featured: parseBoolean(payload.featured),
    sort_order: parseSortOrder(payload.sortOrder),
    visibility: parseVisibility(payload.visibility),
  };
}

function buildCourseOffering(payload: Record<string, unknown>) {
  const displayDates = optionalText(payload.sessionDates);
  const startDate = optionalDate(payload.startDate);
  const endDate = optionalDate(payload.endDate);
  const meetingPattern = optionalText(payload.meetingPattern);
  const meetingTime = optionalText(payload.meetingTime);

  return {
    slug: buildOfferingSlug(payload.offeringSlug, [startDate, endDate, meetingPattern, meetingTime, displayDates]),
    display_dates: displayDates,
    start_date: startDate,
    end_date: endDate,
    meeting_pattern: meetingPattern,
    meeting_time: meetingTime,
    timezone: optionalText(payload.timezone) || "America/New_York",
    featured: parseBoolean(payload.featured),
    sort_order: parseSortOrder(payload.sortOrder),
    visibility: parseVisibility(payload.visibility),
  };
}

export function buildFreeSessionInsert(payload: Record<string, unknown>) {
  const title = requiredText(payload.title, "Title");
  const slug = requiredSlug(payload.slug, title);
  const ages = parseAgeBounds(payload);

  return {
    program: {
      slug,
      title,
      page_title: optionalText(payload.pageTitle) || title,
      program_type: "free_session",
      level: optionalText(payload.level) || "Beginner",
      ...ages,
      age_range: null,
      summary: requiredText(payload.description, "Description"),
      description: requiredText(payload.description, "Description"),
      bullets: parseLines(payload.bulletsText),
      format: optionalText(payload.format) || "Live Online",
      image: requiredText(payload.image, "Image path"),
      register_url: requiredText(payload.registerUrl, "Register URL"),
      enroll_href: optionalText(payload.enrollHref) || buildRequestInfoHref(title),
      detail_path: optionalText(payload.detailPath) || `/courses/free/${slug}`,
      hero_badge_label: optionalText(payload.heroBadgeLabel),
      card_badge_label: "Free Session",
      sort_order: parseSortOrder(payload.sortOrder),
      featured: parseBoolean(payload.featured),
      back_href: optionalText(payload.backHref),
      status: parseStatus(payload.status),
    },
    offering: buildFreeSessionOffering(payload),
  };
}

export function buildCourseInsert(payload: Record<string, unknown>) {
  const title = requiredText(payload.title, "Title");
  const slug = requiredSlug(payload.slug, title);
  const ages = parseAgeBounds(payload);

  return {
    program: {
      slug,
      title,
      program_type: "cohort",
      level: requiredText(payload.level, "Level"),
      track_label: requiredText(payload.track, "Track / age group"),
      ...ages,
      age_range: null,
      summary: requiredText(payload.blurb, "Short description"),
      description: optionalText(payload.description),
      image: requiredText(payload.image, "Image path"),
      learn_more_href: optionalText(payload.learnMoreHref),
      enroll_href: optionalText(payload.enrollHref) || buildRequestInfoHref(title),
      card_badge_label: "Cohort",
      sort_order: parseSortOrder(payload.sortOrder),
      featured: parseBoolean(payload.featured),
      status: parseStatus(payload.status),
    },
    offering: buildCourseOffering(payload),
  };
}

export function buildFreeSessionOfferingInsert(payload: Record<string, unknown>) {
  return buildFreeSessionOffering(payload);
}

export function buildCourseOfferingInsert(payload: Record<string, unknown>) {
  return buildCourseOffering(payload);
}

export function buildFreeSessionProgramUpdate(payload: Record<string, unknown>) {
  const title = requiredText(payload.title, "Title");
  const slug = requiredSlug(payload.slug, title);
  const ages = parseAgeBounds(payload);

  return {
    slug,
    title,
    page_title: optionalText(payload.pageTitle) || title,
    level: optionalText(payload.level) || "Beginner",
    ...ages,
    age_range: null,
    summary: requiredText(payload.description, "Description"),
    description: requiredText(payload.description, "Description"),
    bullets: parseLines(payload.bulletsText),
    format: optionalText(payload.format) || "Live Online",
    image: requiredText(payload.image, "Image path"),
    register_url: requiredText(payload.registerUrl, "Register URL"),
    enroll_href: optionalText(payload.enrollHref) || buildRequestInfoHref(title),
    detail_path: optionalText(payload.detailPath) || `/courses/free/${slug}`,
    hero_badge_label: optionalText(payload.heroBadgeLabel),
    sort_order: parseSortOrder(payload.sortOrder),
    featured: parseBoolean(payload.featured),
    back_href: optionalText(payload.backHref),
    status: parseStatus(payload.status),
  };
}

export function buildCourseProgramUpdate(payload: Record<string, unknown>) {
  const title = requiredText(payload.title, "Title");
  const slug = requiredSlug(payload.slug, title);
  const ages = parseAgeBounds(payload);

  return {
    slug,
    title,
    level: requiredText(payload.level, "Level"),
    track_label: requiredText(payload.track, "Track / age group"),
    ...ages,
    age_range: null,
    summary: requiredText(payload.blurb, "Short description"),
    description: optionalText(payload.description),
    image: requiredText(payload.image, "Image path"),
    learn_more_href: optionalText(payload.learnMoreHref),
    enroll_href: optionalText(payload.enrollHref) || buildRequestInfoHref(title),
    sort_order: parseSortOrder(payload.sortOrder),
    featured: parseBoolean(payload.featured),
    status: parseStatus(payload.status),
  };
}

export function buildFreeSessionOfferingUpdate(payload: Record<string, unknown>) {
  return buildFreeSessionOffering(payload);
}

export function buildCourseOfferingUpdate(payload: Record<string, unknown>) {
  return buildCourseOffering(payload);
}

export function buildBlogInsert(payload: Record<string, unknown>) {
  const title = requiredText(payload.title, "Title");
  const slug = requiredSlug(payload.slug, title);
  const description = requiredText(payload.description, "Description");
  const contentMarkdown = requiredText(payload.contentMarkdown, "Blog content");

  return {
    slug,
    title,
    description,
    excerpt: optionalText(payload.excerpt),
    content_markdown: contentMarkdown,
    category: optionalText(payload.category) || "Blog",
    image: optionalText(payload.image),
    seo_title: optionalText(payload.seoTitle),
    seo_description: optionalText(payload.seoDescription),
    published_at: optionalText(payload.publishedAt) || new Date().toISOString().slice(0, 10),
    featured: parseBoolean(payload.featured),
    status: parseStatus(payload.status),
  };
}

export function buildBlogUpdate(payload: Record<string, unknown>) {
  const title = requiredText(payload.title, "Title");
  const slug = requiredSlug(payload.slug, title);
  const description = requiredText(payload.description, "Description");
  const contentMarkdown = requiredText(payload.contentMarkdown, "Blog content");

  return {
    slug,
    title,
    description,
    excerpt: optionalText(payload.excerpt),
    content_markdown: contentMarkdown,
    category: optionalText(payload.category) || "Blog",
    image: optionalText(payload.image),
    seo_title: optionalText(payload.seoTitle),
    seo_description: optionalText(payload.seoDescription),
    published_at: optionalText(payload.publishedAt) || new Date().toISOString().slice(0, 10),
    featured: parseBoolean(payload.featured),
    status: parseStatus(payload.status),
  };
}
