import { getAllBlogPosts } from "./blog";
import { getAllSitemapOfferingEntries } from "./programs";

export type SitemapEntry = {
  path: string;
  lastModified?: string | null;
  changeFrequency?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
};

function toIsoDate(value: string | null | undefined) {
  if (!value) {
    return null;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return parsed.toISOString();
}

export async function getSitemapEntries(): Promise<SitemapEntry[]> {
  const nowIso = new Date().toISOString();
  const staticEntries: SitemapEntry[] = [
    { path: "/", changeFrequency: "daily", priority: 1.0, lastModified: nowIso },
    { path: "/courses", changeFrequency: "daily", priority: 0.95, lastModified: nowIso },
    { path: "/free-sessions", changeFrequency: "daily", priority: 0.95, lastModified: nowIso },
    { path: "/summer-schedule-2026", changeFrequency: "daily", priority: 0.95, lastModified: nowIso },
    { path: "/about", changeFrequency: "monthly", priority: 0.7, lastModified: nowIso },
    { path: "/contact", changeFrequency: "monthly", priority: 0.7, lastModified: nowIso },
    { path: "/request-info", changeFrequency: "weekly", priority: 0.8, lastModified: nowIso },
    { path: "/blogs", changeFrequency: "weekly", priority: 0.85, lastModified: nowIso },
  ];

  const [blogPosts, offeringEntries] = await Promise.all([
    getAllBlogPosts(),
    getAllSitemapOfferingEntries(),
  ]);

  const blogEntries: SitemapEntry[] = blogPosts.map((post) => ({
    path: `/blogs/${post.slug}`,
    lastModified: toIsoDate(post.date),
    changeFrequency: "monthly",
    priority: 0.72,
  }));

  const programEntries: SitemapEntry[] = offeringEntries.map((entry) => ({
    path: entry.path,
    lastModified: toIsoDate(entry.updatedAt),
    changeFrequency: "weekly",
    priority: entry.programType === "cohort" ? 0.9 : 0.88,
  }));

  const unique = new Map<string, SitemapEntry>();

  for (const entry of [...staticEntries, ...blogEntries, ...programEntries]) {
    const existing = unique.get(entry.path);

    if (!existing) {
      unique.set(entry.path, entry);
      continue;
    }

    const existingTime = existing.lastModified ? Date.parse(existing.lastModified) : 0;
    const nextTime = entry.lastModified ? Date.parse(entry.lastModified) : 0;

    if (nextTime > existingTime) {
      unique.set(entry.path, { ...existing, ...entry });
    }
  }

  return Array.from(unique.values());
}
