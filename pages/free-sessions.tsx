import {
  Box,
  Container,
  SimpleGrid,
} from "@chakra-ui/react";
import type { GetStaticProps } from "next";
import PageIntro from "../components/PageIntro";
import ProgramCard from "../components/ProgramCard";
import SeoHead from "../components/SeoHead";
import SiteHeader from "../components/SiteHeader";
import type { FreeSessionProgram } from "../lib/programs";
import { toAbsoluteUrl } from "../lib/seo";
import { CARD_GRID_GAP, CONTAINER_PX, PAGE_HERO_PAD, PAGE_SECTION_PAD } from "../lib/design-system";
import { SECTION_ALT_BG } from "../lib/brand";

type FreeSessionsPageProps = {
  freeSessions: FreeSessionProgram[];
};

export const getStaticProps: GetStaticProps<FreeSessionsPageProps> = async () => {
  const { getProgramsContent } = await import("../lib/programs");
  const { freeSessions } = await getProgramsContent();

  return {
    props: {
      freeSessions,
    },
    revalidate: 60,
  };
};

export default function FreeSessionsPage({ freeSessions }: FreeSessionsPageProps) {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Free Coding Sessions",
      description: "Browse Enkode's live online free sessions for students exploring coding, robotics, and creative tech.",
      url: toAbsoluteUrl("/free-sessions"),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: freeSessions.map((session, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: session.title,
        url: toAbsoluteUrl(session.detailPath),
      })),
    },
  ];

  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SeoHead
        title="Free Coding Sessions for Kids | Enkode"
        description="Explore Enkode's free live online coding and robotics sessions for students who want to try concept-first, small-group learning."
        path="/free-sessions"
        structuredData={structuredData}
      />
      <SiteHeader />

      <Box py={PAGE_HERO_PAD} bg={SECTION_ALT_BG}>
        <Container maxW="7xl" px={CONTAINER_PX}>
          <PageIntro
            badge="Free Sessions"
            title="Explore Free Sessions"
            description="Short, hands-on classes so students can explore before enrolling."
            align="center"
          />
        </Container>
      </Box>

      <Box py={PAGE_SECTION_PAD} bg="white" id="free-sessions">
        <Container maxW="7xl" px={CONTAINER_PX}>
          <SimpleGrid columns={{ base: 1, md: 3 }} columnGap={CARD_GRID_GAP} rowGap={CARD_GRID_GAP}>
            {freeSessions.map((session) => (
              <ProgramCard
                key={session.slug}
                image={session.image}
                title={session.title}
                badge={session.cardBadgeLabel}
                meta={`Level: ${session.level}`}
                learnMoreHref={session.detailPath}
                enrollHref={session.enrollHref}
              />
            ))}
          </SimpleGrid>
        </Container>
      </Box>
    </Box>
  );
}
