import { Box, Heading, Text } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import type { BlogPostPreview } from "../lib/blog";
import { PrimaryCtaButton } from "./CtaButtons";
import SurfaceCard from "./SurfaceCard";
import { BRAND_ACCENT, BRAND_MUTED, BRAND_SURFACE, BRAND_TEXT, SECTION_ALT_BG } from "../lib/brand";
import { SURFACE_PANEL_PADDING } from "../lib/design-system";

type BlogCardProps = {
  post: BlogPostPreview;
  compact?: boolean;
  showButton?: boolean;
  buttonLabel?: string;
};

export default function BlogCard({
  post,
  compact = false,
  showButton = false,
  buttonLabel = "Read More",
}: BlogCardProps) {
  return (
    <SurfaceCard overflow="hidden" h="100%" display="flex" flexDirection="column" hoverLift>
      <NextLink href={`/blogs/${post.slug}`} style={{ textDecoration: "none" }}>
        <Box position="relative" h={compact ? "220px" : "240px"} overflow="hidden" bg={SECTION_ALT_BG}>
          {post.image ? (
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              style={{ objectFit: "cover" }}
            />
          ) : (
            <Box
              h="100%"
              px={6}
              py={5}
              display="flex"
              flexDirection="column"
              justifyContent="space-between"
              bg={`linear-gradient(135deg, ${SECTION_ALT_BG} 0%, ${BRAND_SURFACE} 100%)`}
            >
              <Text
                fontSize="xs"
                textTransform="uppercase"
                letterSpacing="0.12em"
                fontWeight={700}
                color={BRAND_ACCENT}
              >
                {post.category}
              </Text>
              <Heading
                size="md"
                fontFamily="'Sora', sans-serif"
                fontWeight={700}
                color={BRAND_TEXT}
                maxW="16ch"
              >
                {post.title}
              </Heading>
            </Box>
          )}
        </Box>
      </NextLink>

      <Box p={SURFACE_PANEL_PADDING} display="flex" flexDirection="column" flex="1">
        {!compact ? (
          <Text
            fontSize="0.72rem"
            textTransform="uppercase"
            letterSpacing="0.12em"
            fontWeight={700}
            color={BRAND_ACCENT}
          >
            {post.category}
          </Text>
        ) : null}

        <Heading
          fontSize={compact ? { base: "1.02rem", md: "1.08rem" } : { base: "1.1rem", md: "1.22rem" }}
          fontFamily="'Sora', sans-serif"
          fontWeight={700}
          color={BRAND_TEXT}
          mt={compact ? 0 : 2}
          lineHeight={1.3}
        >
          <NextLink href={`/blogs/${post.slug}`} style={{ textDecoration: "none" }}>
            {post.title}
          </NextLink>
        </Heading>

        {!compact ? (
          <Text fontSize="0.95rem" color={BRAND_MUTED} mt={2.5} flex="1" lineHeight={1.75}>
            {post.excerpt}
          </Text>
        ) : null}

        <Text fontSize="0.76rem" color={BRAND_MUTED} mt={compact ? 2.5 : 4.5} lineHeight={1.6}>
          {post.formattedDate} | {post.readTime}
        </Text>

        {showButton ? (
          <PrimaryCtaButton asChild mt={4} alignSelf={{ base: "stretch", sm: "flex-start" }} size="sm">
            <NextLink href={`/blogs/${post.slug}`}>{buttonLabel}</NextLink>
          </PrimaryCtaButton>
        ) : null}
      </Box>
    </SurfaceCard>
  );
}
