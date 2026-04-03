import type { NextApiRequest, NextApiResponse } from "next";
import { authenticateAdminRequest } from "../../../lib/admin-auth";
import { buildBlogInsert } from "../../../lib/admin-content";
import { getSupabaseAdminClient } from "../../../lib/supabase-admin";

type BlogRow = {
  id: string;
  title: string | null;
  slug: string | null;
  description: string | null;
  excerpt: string | null;
  category: string | null;
  image: string | null;
  seo_title: string | null;
  seo_description: string | null;
  published_at: string | null;
  content_markdown: string | null;
  featured: boolean | null;
  status: string | null;
};

function mapBlogRow(row: BlogRow) {
  return {
    id: row.id,
    title: row.title || "",
    slug: row.slug || "",
    description: row.description || "",
    excerpt: row.excerpt || "",
    category: row.category || "Blog",
    image: row.image || "",
    seoTitle: row.seo_title || "",
    seoDescription: row.seo_description || "",
    publishedAt: row.published_at || "",
    contentMarkdown: row.content_markdown || "",
    featured: row.featured ?? false,
    status: row.status || "draft",
  };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST" && req.method !== "GET") {
    res.setHeader("Allow", "GET, POST");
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

  if (req.method === "GET") {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("id, slug, title, description, excerpt, content_markdown, category, image, seo_title, seo_description, published_at, featured, status, created_at")
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json(((data ?? []) as BlogRow[]).map(mapBlogRow));
  }

  try {
    const row = buildBlogInsert((req.body || {}) as Record<string, unknown>);
    const { data, error } = await supabase.from("blog_posts").insert(row).select("id, slug").single();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(201).json({ message: "Blog post created.", record: data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create blog post.";
    return res.status(400).json({ error: message });
  }
}
