import {
  Box,
  Container,
  SimpleGrid,
} from "@chakra-ui/react";
import type { GetStaticProps } from "next";
import PageIntro from "../../components/PageIntro";
import ProgramCard from "../../components/ProgramCard";
import SeoHead from "../../components/SeoHead";
import SiteHeader from "../../components/SiteHeader";
import type { PaidCourseProgram } from "../../lib/programs";
import { toAbsoluteUrl } from "../../lib/seo";
import { CARD_GRID_GAP, CONTAINER_PX, PAGE_HERO_PAD, PAGE_SECTION_PAD } from "../../lib/design-system";
import { SECTION_ALT_BG } from "../../lib/brand";

type CoursesPageProps = {
  paidCourses: PaidCourseProgram[];
};

export const getStaticProps: GetStaticProps<CoursesPageProps> = async () => {
  const { getProgramsContent } = await import("../../lib/programs");
  const { paidCourses } = await getProgramsContent();

  return {
    props: {
      paidCourses,
    },
    revalidate: 60,
  };
};

export default function CoursesPage({ paidCourses }: CoursesPageProps) {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "All Enkode Courses",
      description: "Browse Enkode's online coding cohorts for students learning Python, robotics, and databases.",
      url: toAbsoluteUrl("/courses"),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: paidCourses.map((course, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: course.title,
        url: toAbsoluteUrl(course.learnMoreHref || "/courses"),
      })),
    },
  ];

  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SeoHead
        title="Online Coding Courses for Kids and Teens | Enkode"
        description="Explore Enkode's online coding courses and cohorts designed to help students build real problem-solving skills through projects."
        path="/courses"
        structuredData={structuredData}
      />
      <SiteHeader />

      <Box py={PAGE_HERO_PAD} bg={SECTION_ALT_BG}>
        <Container maxW="7xl" px={CONTAINER_PX}>
          <PageIntro
            badge="All Courses"
            title="Explore All Courses"
            description="Full cohort programs built to help students think, build, and ship real projects."
            align="center"
          />
        </Container>
      </Box>

      <Box py={PAGE_SECTION_PAD} bg="white" id="paid-courses">
        <Container maxW="7xl" px={CONTAINER_PX}>
          <SimpleGrid columns={{ base: 1, md: 3 }} columnGap={CARD_GRID_GAP} rowGap={CARD_GRID_GAP}>
            {paidCourses.map((course) => (
              <ProgramCard
                key={course.slug}
                image={course.image}
                title={course.title}
                badge={course.cardBadgeLabel}
                eyebrow={course.track}
                description={course.blurb}
                meta={`Level: ${course.level}`}
                learnMoreHref={course.learnMoreHref}
                enrollHref={course.enrollHref}
              />
            ))}
          </SimpleGrid>
        </Container>
      </Box>
    </Box>
  );
}
