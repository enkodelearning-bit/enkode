import type { GetServerSideProps } from "next";
import { toAbsoluteUrl } from "../lib/seo";
import { getSitemapEntries } from "../lib/sitemap";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function buildUrlNode(
  loc: string,
  options?: {
    lastModified?: string | null;
    changeFrequency?: string;
    priority?: number;
  },
) {
  const lastModified = options?.lastModified ? `<lastmod>${escapeXml(options.lastModified)}</lastmod>` : "";
  const changeFrequency = options?.changeFrequency
    ? `<changefreq>${escapeXml(options.changeFrequency)}</changefreq>`
    : "";
  const priority =
    typeof options?.priority === "number" ? `<priority>${options.priority.toFixed(2)}</priority>` : "";

  return `<url><loc>${escapeXml(loc)}</loc>${lastModified}${changeFrequency}${priority}</url>`;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const entries = await getSitemapEntries();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
    entries
      .map((entry) =>
        buildUrlNode(toAbsoluteUrl(entry.path), {
          lastModified: entry.lastModified,
          changeFrequency: entry.changeFrequency,
          priority: entry.priority,
        }),
      )
      .join("") +
    `</urlset>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.write(xml);
  res.end();

  return { props: {} };
};

export default function SitemapXml() {
  return null;
}
