import { Box, Container, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { GetStaticProps } from "next";
import PageIntro from "../../components/PageIntro";
import ProgramCard from "../../components/ProgramCard";
import SeoHead from "../../components/SeoHead";
import SiteHeader from "../../components/SiteHeader";
import { BRAND_MUTED, BRAND_PAPER, BRAND_TEXT, SECTION_ALT_BG } from "../../lib/brand";
import { CONTAINER_PX, PAGE_HERO_PAD, PAGE_SECTION_PAD } from "../../lib/design-system";
import type { FreeSessionProgram, PaidCourseProgram } from "../../lib/programs";
import { buildAllProgramCardItems } from "../../lib/program-browse";
import { toAbsoluteUrl } from "../../lib/seo";

type CoursesPageProps = {
  freeSessions: FreeSessionProgram[];
  paidCourses: PaidCourseProgram[];
};

export const getStaticProps: GetStaticProps<CoursesPageProps> = async () => {
  const { getProgramsContent } = await import("../../lib/programs");
  const { freeSessions, paidCourses } = await getProgramsContent();

  return {
    props: {
      freeSessions,
      paidCourses,
    },
    revalidate: 60,
  };
};

export default function CoursesPage({ freeSessions, paidCourses }: CoursesPageProps) {
  const cards = buildAllProgramCardItems(freeSessions, paidCourses);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Enkode Programs",
      description:
        "Browse Enkode's free sessions and live cohort programs for students learning coding, robotics, and problem-solving.",
      url: toAbsoluteUrl("/courses"),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: cards.map((card, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: card.title,
        url: toAbsoluteUrl(card.secondaryHref || card.primaryHref),
      })),
    },
  ];

  return (
    <Box bg={BRAND_PAPER} minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SeoHead
        title="Online Coding Programs for Kids and Teens | Enkode"
        description="Explore all Enkode offerings in one place, including free discovery sessions and full live cohorts."
        path="/courses"
        structuredData={structuredData}
      />
      <SiteHeader />

      <Box py={PAGE_HERO_PAD} bg={SECTION_ALT_BG}>
        <Container maxW="7xl" px={CONTAINER_PX}>
          <PageIntro
            title="Explore All Programs"
            description="Browse both free sessions and full cohorts in one place, using the same card layout so families can compare quickly."
            align="center"
          />
        </Container>
      </Box>

      <Box py={PAGE_SECTION_PAD} bg={BRAND_PAPER}>
        <Container maxW="7xl" px={CONTAINER_PX}>
          <Stack gap={4} mb={8} textAlign={{ base: "left", md: "center" }}>
            <Text
              fontSize="0.82rem"
              fontWeight={800}
              letterSpacing="0.14em"
              textTransform="uppercase"
              color={BRAND_MUTED}
            >
              Free + Cohort Programs
            </Text>
            <Text fontSize="sm" color={BRAND_MUTED}>
              {cards.length} total {cards.length === 1 ? "program" : "programs"} available now
            </Text>
          </Stack>

          {cards.length ? (
            <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap={{ base: 5, md: 6 }}>
              {cards.map((card) => (
                <ProgramCard
                  key={`${card.type}-${card.id}`}
                  image={card.image}
                  title={card.title}
                  programType={card.type}
                  eyebrow={card.eyebrow}
                  description={card.description}
                  metaLine={card.metaLine}
                  secondaryAction={
                    card.secondaryHref
                      ? {
                          href: card.secondaryHref,
                          label: card.secondaryLabel || "Learn More",
                          external: card.secondaryExternal,
                        }
                      : null
                  }
                  primaryAction={{
                    href: card.primaryHref,
                    label: card.primaryLabel,
                    external: card.primaryExternal,
                  }}
                />
              ))}
            </SimpleGrid>
          ) : (
            <Box
              bg="white"
              border="1px solid"
              borderColor="blackAlpha.100"
              borderRadius="24px"
              px={{ base: 6, md: 8 }}
              py={{ base: 8, md: 10 }}
              textAlign="center"
              boxShadow="0 14px 30px rgba(15, 23, 42, 0.08)"
            >
              <Text fontFamily="'Sora', sans-serif" fontWeight={700} color={BRAND_TEXT}>
                No programs are published yet.
              </Text>
              <Text mt={2} color={BRAND_MUTED}>
                Add a free session or cohort in Supabase and it will appear here automatically.
              </Text>
            </Box>
          )}
        </Container>
      </Box>
    </Box>
  );
}
