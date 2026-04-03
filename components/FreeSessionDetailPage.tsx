import { Box, Container, Heading, Link, SimpleGrid, Stack, Text, HStack } from "@chakra-ui/react";
import NextLink from "next/link";
import { PrimaryCtaButton, SecondaryCtaButton } from "./CtaButtons";
import SeoHead from "./SeoHead";
import SiteHeader from "./SiteHeader";
import SurfaceCard from "./SurfaceCard";
import { CONTAINER_PX, PAGE_SECTION_PAD, SECTION_GRID_GAP } from "../lib/design-system";
import type { FreeSessionProgram } from "../lib/programs";
import { toAbsoluteUrl } from "../lib/seo";
import {
  BRAND_ACCENT,
  BRAND_ACCENT_SOFT,
  BRAND_MUTED,
  BRAND_PAPER,
  BRAND_TEXT,
  SECTION_ALT_BG,
} from "../lib/brand";

type FreeSessionDetailPageProps = {
  session: FreeSessionProgram;
};

export default function FreeSessionDetailPage({ session }: FreeSessionDetailPageProps) {
  const seoDescription =
    session.description ||
    `${session.pageTitle} is a live free coding session for ${session.ageRange || "students"} at Enkode.`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: session.pageTitle,
      description: seoDescription,
      provider: {
        "@type": "EducationalOrganization",
        name: "Enkode",
        url: toAbsoluteUrl("/"),
      },
      educationalLevel: session.level,
      image: toAbsoluteUrl(session.image),
      url: toAbsoluteUrl(session.detailPath),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: toAbsoluteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Free Sessions",
          item: toAbsoluteUrl("/free-sessions"),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: session.pageTitle,
          item: toAbsoluteUrl(session.detailPath),
        },
      ],
    },
  ];

  return (
    <Box bg={BRAND_PAPER} minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SeoHead
        title={`${session.pageTitle} | Enkode`}
        description={seoDescription}
        path={session.detailPath}
        image={session.image}
        structuredData={structuredData}
      />
      <SiteHeader backHref={session.backHref ?? undefined} />

      <Box py={PAGE_SECTION_PAD} bg={SECTION_ALT_BG} className="section-grid-bg">
        <Container maxW="7xl" px={CONTAINER_PX} className="section-content">
          <HStack gap={2} mb={5} fontSize="sm" color={BRAND_MUTED} flexWrap="wrap">
            <Link as={NextLink} href="/" color={BRAND_MUTED} _hover={{ color: BRAND_TEXT, textDecoration: "none" }}>
              Home
            </Link>
            <Text>/</Text>
            <Link
              as={NextLink}
              href="/free-sessions"
              color={BRAND_MUTED}
              _hover={{ color: BRAND_TEXT, textDecoration: "none" }}
            >
              Free Sessions
            </Link>
            <Text>/</Text>
            <Text color={BRAND_TEXT} fontWeight={600}>
              {session.pageTitle}
            </Text>
          </HStack>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={SECTION_GRID_GAP} alignItems="center">
            <Stack gap={5}>
              <Heading size="2xl" className="section-title">
                {session.pageTitle}
              </Heading>

              <Text fontSize="lg" color={BRAND_MUTED}>
                {session.description}
              </Text>

              <Stack gap={3} color={BRAND_MUTED}>
                {session.bullets.map((bullet) => (
                  <HStack key={bullet} gap={3} align="start">
                    <Box className="check-pill" aria-hidden="true" />
                    <Text>{bullet}</Text>
                  </HStack>
                ))}
              </Stack>
            </Stack>

            <SurfaceCard className="compare-card is-detail">
              <Stack gap={4}>
                <Text fontWeight="bold" color={BRAND_TEXT}>
                  Session Details
                </Text>
                <Box>
                  <Text fontSize="xs" color={BRAND_MUTED}>
                    Class dates
                  </Text>
                  <Text fontWeight="semibold">{session.sessionDates}</Text>
                </Box>
                <Box>
                  <Text fontSize="xs" color={BRAND_MUTED}>
                    Format
                  </Text>
                  <Text fontWeight="semibold">{session.format}</Text>
                </Box>
                <Box>
                  <Text fontSize="xs" color={BRAND_MUTED}>
                    Age group
                  </Text>
                  <Text fontWeight="semibold">{session.ageRange}</Text>
                </Box>
                <PrimaryCtaButton asChild w={{ base: "full", sm: "auto" }}>
                  <a href={session.registerUrl} target="_blank" rel="noopener noreferrer">
                    Register Now
                  </a>
                </PrimaryCtaButton>
                <Stack direction={{ base: "column", sm: "row" }} gap={3} pt={1}>
                  <SecondaryCtaButton asChild>
                    <NextLink href="/courses">Explore All Programs</NextLink>
                  </SecondaryCtaButton>
                  <SecondaryCtaButton asChild>
                    <NextLink href="/summer-schedule-2026">View Summer Schedule</NextLink>
                  </SecondaryCtaButton>
                </Stack>
              </Stack>
            </SurfaceCard>
          </SimpleGrid>
        </Container>
      </Box>

      <style jsx global>{`
        .section-grid-bg {
          position: relative;
          overflow: hidden;
        }

        .section-grid-bg::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(to right, rgba(15, 23, 42, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15, 23, 42, 0.08) 1px, transparent 1px);
          background-size: 90px 90px;
          opacity: 0.35;
          pointer-events: none;
        }

        .section-content {
          position: relative;
          z-index: 1;
        }

        .section-title {
          font-family: "Sora", sans-serif;
          font-weight: 800;
          color: ${BRAND_TEXT};
          letter-spacing: -0.01em;
        }

        .compare-card {
          background: white;
          border-radius: 16px;
          border: 1px solid rgba(15, 23, 42, 0.1);
          padding: 20px;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
        }

        .compare-card.is-detail {
          border: 2px solid ${BRAND_ACCENT};
          box-shadow: 0 12px 26px rgba(15, 23, 42, 0.12);
        }

        .check-pill {
          width: 28px;
          height: 28px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: ${BRAND_ACCENT_SOFT};
          font-weight: 700;
          font-size: 0.9rem;
          margin-top: 2px;
          flex-shrink: 0;
          position: relative;
        }

        .check-pill::before {
          content: "";
          width: 8px;
          height: 14px;
          border-right: 2px solid ${BRAND_ACCENT};
          border-bottom: 2px solid ${BRAND_ACCENT};
          transform: rotate(45deg);
          display: block;
        }
      `}</style>
    </Box>
  );
}
