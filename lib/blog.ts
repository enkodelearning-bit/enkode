import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const BLOG_DIRECTORY = path.join(process.cwd(), "content", "blog");

type BlogFrontmatter = {
  title?: string;
  description?: string;
  excerpt?: string;
  date?: string;
  category?: string;
  image?: string;
  seoTitle?: string;
  seoDescription?: string;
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
};

export type BlogPost = BlogPostPreview & {
  contentHtml: string;
  seoTitle: string;
  seoDescription: string;
};

function getBlogFilePath(slug: string) {
  return path.join(BLOG_DIRECTORY, `${slug}.md`);
}

function stripMarkdown(markdown: string) {
  return markdown
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/\[[^\]]+\]\([^)]+\)/g, "$1")
    .replace(/[*_`>#-]/g, "")
    .replace(/\n+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getExcerpt(frontmatter: BlogFrontmatter, content: string) {
  if (frontmatter.excerpt?.trim()) {
    return frontmatter.excerpt.trim();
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

function getPreviewFromFile(slug: string) {
  const fileContents = fs.readFileSync(getBlogFilePath(slug), "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = data as BlogFrontmatter;

  if (!frontmatter.title || !frontmatter.date || !frontmatter.description) {
    throw new Error(`Blog post "${slug}" is missing required frontmatter.`);
  }

  return {
    slug,
    title: frontmatter.title,
    description: frontmatter.description,
    excerpt: getExcerpt(frontmatter, content),
    date: frontmatter.date,
    formattedDate: formatDate(frontmatter.date),
    category: frontmatter.category?.trim() || "Blog",
    image: frontmatter.image?.trim() || null,
    readTime: getReadTime(content),
  } satisfies BlogPostPreview;
}

export function getBlogSlugs() {
  if (!fs.existsSync(BLOG_DIRECTORY)) {
    return [];
  }

  return fs
    .readdirSync(BLOG_DIRECTORY)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => fileName.replace(/\.md$/, ""));
}

export function getAllBlogPosts() {
  return getBlogSlugs()
    .map((slug) => getPreviewFromFile(slug))
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime());
}

export function getFeaturedBlogPosts(limit = 3) {
  return getAllBlogPosts().slice(0, limit);
}

export function getRelatedBlogPosts(slug: string, category: string, limit = 3) {
  const posts = getAllBlogPosts().filter((post) => post.slug !== slug);
  const matchingCategory = posts.filter((post) => post.category.toLowerCase() === category.toLowerCase());
  const remaining = posts.filter((post) => post.category.toLowerCase() !== category.toLowerCase());

  return [...matchingCategory, ...remaining].slice(0, limit);
}

export async function getBlogPostBySlug(slug: string) {
  if (!fs.existsSync(getBlogFilePath(slug))) {
    return null;
  }

  const fileContents = fs.readFileSync(getBlogFilePath(slug), "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = data as BlogFrontmatter;

  if (!frontmatter.title || !frontmatter.date || !frontmatter.description) {
    throw new Error(`Blog post "${slug}" is missing required frontmatter.`);
  }

  const preview = getPreviewFromFile(slug);
  const contentHtml = await marked.parse(content);

  return {
    ...preview,
    contentHtml,
    seoTitle: frontmatter.seoTitle?.trim() || preview.title,
    seoDescription: frontmatter.seoDescription?.trim() || preview.description,
  } satisfies BlogPost;
}
