import type { GetServerSideProps } from "next";
import { toAbsoluteUrl } from "../lib/seo";

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const robots = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /admin/",
    "Disallow: /api/admin",
    "Disallow: /api/admin/",
    "",
    `Sitemap: ${toAbsoluteUrl("/sitemap.xml")}`,
  ].join("\n");

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.write(robots);
  res.end();

  return { props: {} };
};

export default function RobotsTxt() {
  return null;
}
