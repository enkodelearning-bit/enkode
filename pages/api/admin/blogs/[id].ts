import type { NextApiRequest, NextApiResponse } from "next";
import { authenticateAdminRequest } from "../../../../lib/admin-auth";
import { buildBlogUpdate } from "../../../../lib/admin-content";
import { getSupabaseAdminClient } from "../../../../lib/supabase-admin";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "PATCH" && req.method !== "DELETE") {
    res.setHeader("Allow", "PATCH, DELETE");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const auth = await authenticateAdminRequest(req);

  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.message });
  }

  const blogId = typeof req.query.id === "string" ? req.query.id : null;

  if (!blogId) {
    return res.status(400).json({ error: "Blog id is required." });
  }

  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return res.status(500).json({ error: "Supabase admin client is not configured." });
  }

  const { data: existingBlog, error: existingBlogError } = await supabase
    .from("blog_posts")
    .select("id, title")
    .eq("id", blogId)
    .single();

  if (existingBlogError || !existingBlog) {
    return res.status(404).json({ error: "Blog post not found." });
  }

  if (req.method === "DELETE") {
    const { error } = await supabase.from("blog_posts").delete().eq("id", blogId);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json({ message: `${existingBlog.title} deleted.` });
  }

  try {
    const payload = buildBlogUpdate((req.body || {}) as Record<string, unknown>);

    const { error } = await supabase
      .from("blog_posts")
      .update({
        ...payload,
        updated_at: new Date().toISOString(),
      })
      .eq("id", blogId);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json({ message: `${existingBlog.title} updated.` });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to update blog post.";
    return res.status(400).json({ error: message });
  }
}
