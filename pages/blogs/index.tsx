import { Box, Container, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { GetStaticProps } from "next";
import { useMemo, useState } from "react";
import BlogCard from "../../components/BlogCard";
import PageIntro from "../../components/PageIntro";
import { SecondaryCtaButton } from "../../components/CtaButtons";
import SeoHead from "../../components/SeoHead";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import type { BlogPostPreview } from "../../lib/blog";
import { CARD_GRID_GAP, CONTAINER_PX, PAGE_HERO_PAD, PAGE_SECTION_PAD } from "../../lib/design-system";
import { BRAND_ACCENT, BRAND_ACCENT_HOVER, BRAND_MUTED, BRAND_PAPER, BRAND_TEXT, SECTION_ALT_BG } from "../../lib/brand";

type BlogsPageProps = {
  blogPosts: BlogPostPreview[];
};

export const getStaticProps: GetStaticProps<BlogsPageProps> = async () => {
  const { getAllBlogPosts } = await import("../../lib/blog");

  return {
    props: {
      blogPosts: await getAllBlogPosts(),
    },
  };
};

export default function BlogsPage({ blogPosts }: BlogsPageProps) {
  const categories = useMemo(() => ["All", ...new Set(blogPosts.map((post) => post.category))], [blogPosts]);
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredPosts =
    activeCategory === "All" ? blogPosts : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <Box bg={BRAND_PAPER} minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SeoHead
        title="Enkode Blog"
        description="Read Enkode articles on coding education, project-based learning, and how students build real problem-solving skills."
        path="/blogs"
      />

      <SiteHeader />

      <Box py={PAGE_HERO_PAD} bg={SECTION_ALT_BG}>
        <Container maxW="7xl" px={CONTAINER_PX}>
          <PageIntro
            title="Explore All Posts"
            description="Insights, updates, and practical articles on how students learn to think, build, and grow through coding."
            align="center"
          />
        </Container>
      </Box>

      <Box py={PAGE_SECTION_PAD} bg={BRAND_PAPER}>
        <Container maxW="7xl" px={CONTAINER_PX}>
          <Stack gap={5} mb={8}>
            <Box
              display="flex"
              flexWrap="wrap"
              gap={3}
              justifyContent={{ base: "flex-start", md: "center" }}
            >
              {categories.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <SecondaryCtaButton
                    key={category}
                    size="sm"
                    borderRadius="full"
                    px={5}
                    variant="outline"
                    borderColor={isActive ? BRAND_ACCENT : "blackAlpha.200"}
                    bg={isActive ? BRAND_ACCENT : "white"}
                    color={isActive ? "white" : BRAND_TEXT}
                    _hover={{
                      bg: isActive ? BRAND_ACCENT_HOVER : "gray.50",
                      borderColor: isActive ? BRAND_ACCENT_HOVER : "blackAlpha.300",
                    }}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </SecondaryCtaButton>
                );
              })}
            </Box>

            <Text color={BRAND_MUTED} textAlign={{ base: "left", md: "center" }} fontSize="sm">
              Showing {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"}
              {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
            </Text>
          </Stack>

          <SimpleGrid columns={{ base: 1, md: 3 }} columnGap={CARD_GRID_GAP} rowGap={CARD_GRID_GAP}>
            {filteredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} showButton />
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <SiteFooter />
    </Box>
  );
}
