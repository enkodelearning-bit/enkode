import { Box, Heading, Text } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import type { BlogPostPreview } from "../lib/blog";
import { PrimaryCtaButton } from "./CtaButtons";
import SurfaceCard from "./SurfaceCard";
import { BRAND_ACCENT, SECTION_ALT_BG } from "../lib/brand";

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
              bg="linear-gradient(135deg, #E8EEF8 0%, #F7FAFC 100%)"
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
                color="#0f172a"
                maxW="16ch"
              >
                {post.title}
              </Heading>
            </Box>
          )}
        </Box>
      </NextLink>

      <Box p={5} display="flex" flexDirection="column" flex="1">
        {!compact ? (
          <Text
            fontSize="0.75rem"
            textTransform="uppercase"
            letterSpacing="0.12em"
            fontWeight={700}
            color={BRAND_ACCENT}
          >
            {post.category}
          </Text>
        ) : null}

        <Heading
          size={compact ? "sm" : "md"}
          fontFamily="'Sora', sans-serif"
          fontWeight={700}
          color="#0f172a"
          mt={compact ? 0 : 2}
          lineHeight={1.25}
        >
          <NextLink href={`/blogs/${post.slug}`} style={{ textDecoration: "none" }}>
            {post.title}
          </NextLink>
        </Heading>

        {!compact ? (
          <Text fontSize="sm" color="gray.600" mt={2} flex="1">
            {post.excerpt}
          </Text>
        ) : null}

        <Text fontSize="xs" color="gray.500" mt={compact ? 2 : 4}>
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
