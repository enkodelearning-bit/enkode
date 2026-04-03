import { Badge, Box, Button, Container, Heading, Link, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Image from "next/image";
import NextLink from "next/link";
import BlogCard from "../../components/BlogCard";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import type { BlogPost, BlogPostPreview } from "../../lib/blog";
import {
  BRAND_ACCENT,
  BRAND_ACCENT_HOVER,
  BRAND_ACCENT_SOFT,
  BRAND_MUTED,
  BRAND_PAPER,
  BRAND_SURFACE,
  BRAND_TEXT,
  SECTION_ALT_BG,
} from "../../lib/brand";

type BlogPostPageProps = {
  post: BlogPost;
  relatedPosts: BlogPostPreview[];
};

export const getStaticPaths: GetStaticPaths = async () => {
  const { getBlogSlugs } = await import("../../lib/blog");

  return {
    paths: (await getBlogSlugs()).map((slug) => ({ params: { slug } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<BlogPostPageProps> = async ({ params }) => {
  const { getBlogPostBySlug, getRelatedBlogPosts } = await import("../../lib/blog");
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      post,
      relatedPosts: await getRelatedBlogPosts(post.slug, post.category, 3),
    },
  };
};

export default function BlogPostPage({ post, relatedPosts }: BlogPostPageProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.seoTitle,
    description: post.seoDescription,
    datePublished: post.date,
    dateModified: post.date,
    image: post.image || undefined,
    author: {
      "@type": "Organization",
      name: "Enkode",
    },
    publisher: {
      "@type": "Organization",
      name: "Enkode",
    },
  };

  return (
    <Box bg={BRAND_PAPER} minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <Head>
        <title>{post.seoTitle}</title>
        <meta name="description" content={post.seoDescription} />
        <meta property="og:title" content={post.seoTitle} />
        <meta property="og:description" content={post.seoDescription} />
        <meta property="og:type" content="article" />
        {post.image ? <meta property="og:image" content={post.image} /> : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <SiteHeader />

      <Box py={{ base: 10, md: 16 }} bg={SECTION_ALT_BG}>
        <Container maxW="5xl" px={{ base: 5, md: 8 }}>
          <Stack gap={4}>
            <Link as={NextLink} href="/blogs" color={BRAND_ACCENT} fontWeight={600}>
              Back to all posts
            </Link>
            <Badge bg={BRAND_ACCENT_SOFT} color={BRAND_ACCENT} alignSelf="flex-start" px={3} py={1} borderRadius="full">
              {post.category}
            </Badge>
            <Heading size="2xl" fontFamily="'Sora', sans-serif" fontWeight={800} color={BRAND_TEXT} maxW="16ch">
              {post.title}
            </Heading>
            <Text color={BRAND_MUTED} fontSize="lg" maxW="3xl">
              {post.description}
            </Text>
            <Text fontSize="sm" color={BRAND_MUTED}>
              {post.formattedDate} | {post.readTime}
            </Text>
          </Stack>
        </Container>
      </Box>

      <Box py={{ base: 10, md: 14 }} bg={BRAND_PAPER}>
        <Container maxW="5xl" px={{ base: 5, md: 8 }}>
          <Box
            borderRadius="2xl"
            overflow="hidden"
            border="1px solid"
            borderColor="blackAlpha.100"
            boxShadow="0 14px 30px rgba(15, 23, 42, 0.08)"
            bg="white"
          >
            {post.image ? (
              <Box position="relative" h={{ base: "220px", md: "340px" }}>
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 960px"
                  style={{ objectFit: "cover" }}
                />
              </Box>
            ) : (
              <Box
                minH={{ base: "220px", md: "280px" }}
                px={{ base: 6, md: 10 }}
                py={{ base: 8, md: 10 }}
                bg={`linear-gradient(135deg, ${SECTION_ALT_BG} 0%, ${BRAND_SURFACE} 100%)`}
                display="flex"
                flexDirection="column"
                justifyContent="space-between"
              >
                <Text
                  fontSize="xs"
                  textTransform="uppercase"
                  letterSpacing="0.14em"
                  fontWeight={700}
                  color={BRAND_ACCENT}
                >
                  {post.category}
                </Text>
                <Heading size="xl" fontFamily="'Sora', sans-serif" fontWeight={700} color={BRAND_TEXT} maxW="14ch">
                  {post.title}
                </Heading>
              </Box>
            )}

            <Box px={{ base: 6, md: 10 }} py={{ base: 8, md: 10 }} className="blog-content">
              <Box dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
            </Box>
          </Box>

          {relatedPosts.length ? (
            <Box mt={{ base: 10, md: 14 }}>
              <Stack gap={6}>
                <Box
                  display="flex"
                  flexDirection={{ base: "column", md: "row" }}
                  alignItems={{ base: "flex-start", md: "center" }}
                  justifyContent="space-between"
                  gap={4}
                >
                  <Box>
                    <Text
                      fontSize="xs"
                      textTransform="uppercase"
                      letterSpacing="0.12em"
                      fontWeight={700}
                      color={BRAND_ACCENT}
                      mb={2}
                    >
                      Keep Reading
                    </Text>
                    <Heading size="xl" fontFamily="'Sora', sans-serif" fontWeight={800} color={BRAND_TEXT}>
                      Related Posts
                    </Heading>
                  </Box>

                  <Button asChild size="sm" bg={BRAND_ACCENT} color="white" _hover={{ bg: BRAND_ACCENT_HOVER }}>
                    <NextLink href="/blogs">View All Posts</NextLink>
                  </Button>
                </Box>

                <SimpleGrid columns={{ base: 1, md: 3 }} columnGap={{ base: 5, md: 5 }} rowGap={{ base: 5, md: 5 }}>
                  {relatedPosts.map((relatedPost) => (
                    <BlogCard key={relatedPost.slug} post={relatedPost} showButton />
                  ))}
                </SimpleGrid>
              </Stack>
            </Box>
          ) : null}
        </Container>
      </Box>

      <SiteFooter />

      <style jsx global>{`
        .blog-content h2,
        .blog-content h3,
        .blog-content h4 {
          font-family: "Sora", sans-serif;
          color: ${BRAND_TEXT};
          line-height: 1.2;
          margin-top: 1.9rem;
          margin-bottom: 0.9rem;
        }

        .blog-content h2 {
          font-size: 1.7rem;
          font-weight: 800;
        }

        .blog-content h3 {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .blog-content p,
        .blog-content li {
          color: ${BRAND_MUTED};
          font-size: 1rem;
          line-height: 1.85;
        }

        .blog-content p {
          margin: 0.95rem 0;
        }

        .blog-content ul,
        .blog-content ol {
          margin: 1rem 0;
          padding-left: 1.3rem;
        }

        .blog-content li + li {
          margin-top: 0.45rem;
        }

        .blog-content a {
          color: ${BRAND_ACCENT};
          text-decoration: underline;
          text-underline-offset: 4px;
        }

        .blog-content blockquote {
          margin: 1.4rem 0;
          padding-left: 1rem;
          border-left: 3px solid rgba(91, 95, 239, 0.18);
          color: ${BRAND_MUTED};
        }

        .blog-content code {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
            "Courier New", monospace;
          background: ${BRAND_SURFACE};
          border-radius: 6px;
          padding: 0.12rem 0.35rem;
          font-size: 0.92em;
        }

        .blog-content pre {
          overflow-x: auto;
          padding: 1rem;
          border-radius: 14px;
          background: ${BRAND_TEXT};
          color: #e2e8f0;
          margin: 1.2rem 0;
        }

        .blog-content pre code {
          background: transparent;
          color: inherit;
          padding: 0;
        }
      `}</style>
    </Box>
  );
}
