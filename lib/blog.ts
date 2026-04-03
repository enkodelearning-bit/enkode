import { marked } from "marked";
import { getSupabaseAdminClient } from "./supabase-admin";

type BlogRow = {
  id: string | null;
  slug: string | null;
  title: string | null;
  description: string | null;
  excerpt: string | null;
  content_markdown: string | null;
  category: string | null;
  image: string | null;
  seo_title: string | null;
  seo_description: string | null;
  published_at: string | null;
  featured: boolean | null;
  status: string | null;
  created_at: string | null;
};

export type BlogPostPreview = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  formattedDate: string;
  category: string;
  image: string | null;
  readTime: string;
  featured: boolean;
};

export type BlogPost = BlogPostPreview & {
  contentHtml: string;
  seoTitle: string;
  seoDescription: string;
};

function normalizeText(value: string | null | undefined) {
  const normalized = value?.trim();
  return normalized ? normalized : null;
}

function stripMarkdown(markdown: string) {
  return markdown
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`>#-]/g, "")
    .replace(/\n+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getExcerpt(excerpt: string | undefined, content: string) {
  if (excerpt?.trim()) {
    return excerpt.trim();
  }

  const plainText = stripMarkdown(content);
  return plainText.length > 160 ? `${plainText.slice(0, 157).trim()}...` : plainText;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

function getReadTime(content: string) {
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
}

function sortPosts(posts: BlogPostPreview[]) {
  return [...posts].sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime());
}

async function getDatabaseBlogRows() {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return [] as BlogRow[];
  }

  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) {
    return [] as BlogRow[];
  }

  return (data ?? []) as BlogRow[];
}

function previewFromDatabaseRow(row: BlogRow) {
  const slug = normalizeText(row.slug);
  const title = normalizeText(row.title);
  const description = normalizeText(row.description);
  const content = normalizeText(row.content_markdown);
  const date = normalizeText(row.published_at);

  if (!slug || !title || !description || !content || !date) {
    return null;
  }

  return {
    slug,
    title,
    description,
    excerpt: getExcerpt(row.excerpt ?? undefined, content),
    date,
    formattedDate: formatDate(date),
    category: normalizeText(row.category) || "Blog",
    image: normalizeText(row.image),
    readTime: getReadTime(content),
    featured: row.featured ?? false,
  } satisfies BlogPostPreview;
}

async function getDatabaseBlogPosts() {
  const rows = await getDatabaseBlogRows();
  const previews = rows
    .map((row) => previewFromDatabaseRow(row))
    .filter((row): row is BlogPostPreview => !!row);

  return sortPosts(previews);
}

export async function getBlogSlugs() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => post.slug);
}

export async function getAllBlogPosts() {
  return getDatabaseBlogPosts();
}

export async function getFeaturedBlogPosts(limit = 3) {
  return (await getAllBlogPosts()).slice(0, limit);
}

export async function getRelatedBlogPosts(slug: string, category: string, limit = 3) {
  const posts = (await getAllBlogPosts()).filter((post) => post.slug !== slug);
  const matchingCategory = posts.filter((post) => post.category.toLowerCase() === category.toLowerCase());
  const remaining = posts.filter((post) => post.category.toLowerCase() !== category.toLowerCase());

  return [...matchingCategory, ...remaining].slice(0, limit);
}

async function getDatabaseBlogPostBySlug(slug: string) {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  const row = data as BlogRow;
  const preview = previewFromDatabaseRow(row);
  const content = normalizeText(row.content_markdown);

  if (!preview || !content) {
    return null;
  }

  return {
    preview,
    content,
    seoTitle: normalizeText(row.seo_title) || preview.title,
    seoDescription: normalizeText(row.seo_description) || preview.description,
  };
}

export async function getBlogPostBySlug(slug: string) {
  const source = await getDatabaseBlogPostBySlug(slug);

  if (!source) {
    return null;
  }

  const contentHtml = await marked.parse(source.content);

  return {
    ...source.preview,
    contentHtml,
    seoTitle: source.seoTitle,
    seoDescription: source.seoDescription,
  } satisfies BlogPost;
}
