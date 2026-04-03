import { Box, Container, Heading, HStack, Link, Stack, Text } from "@chakra-ui/react";
import type { GetStaticPaths, GetStaticProps } from "next";
import NextLink from "next/link";
import { PrimaryCtaButton, SecondaryCtaButton } from "../../../components/CtaButtons";
import PageIntro from "../../../components/PageIntro";
import SeoHead from "../../../components/SeoHead";
import SiteHeader from "../../../components/SiteHeader";
import SurfaceCard from "../../../components/SurfaceCard";
import { BRAND_MUTED, BRAND_PAPER, BRAND_TEXT, SECTION_ALT_BG } from "../../../lib/brand";
import { CONTAINER_PX, PAGE_HERO_PAD, PAGE_SECTION_PAD } from "../../../lib/design-system";
import type { PaidCourseProgram } from "../../../lib/programs";
import { toAbsoluteUrl } from "../../../lib/seo";

type CohortOfferingDetailPageProps = {
  course: PaidCourseProgram;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

function getDatesLabel(course: PaidCourseProgram) {
  if (course.startDate && course.endDate) {
    return `${formatDate(course.startDate)} - ${formatDate(course.endDate)}`;
  }

  if (course.startDate) {
    return formatDate(course.startDate);
  }

  return "Date TBD";
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<CohortOfferingDetailPageProps> = async ({ params }) => {
  const programSlug = typeof params?.programSlug === "string" ? params.programSlug : "";
  const offeringSlug = typeof params?.offeringSlug === "string" ? params.offeringSlug : "";
  const { getPaidCourseByOfferingSlug } = await import("../../../lib/programs");
  const course = await getPaidCourseByOfferingSlug(programSlug, offeringSlug);

  if (!course) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      course,
    },
    revalidate: 60,
  };
};

export default function CohortOfferingDetailPage({ course }: CohortOfferingDetailPageProps) {
  const datesLabel = getDatesLabel(course);
  const enrollExternal = /^https?:\/\//i.test(course.enrollHref);
  const scheduleLabel = `${course.meetingPattern || "Pattern TBD"}${course.meetingTime ? ` - ${course.meetingTime}` : ""}`;
  const seoDescription =
    course.blurb ||
    `${course.title} is a live cohort for ${course.track || "students"} with ${scheduleLabel} at Enkode.`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: course.title,
      description: seoDescription,
      provider: {
        "@type": "EducationalOrganization",
        name: "Enkode",
      },
      url: toAbsoluteUrl(course.detailPath),
      image: toAbsoluteUrl(course.image),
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
          name: "Courses",
          item: toAbsoluteUrl("/courses"),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: course.title,
          item: toAbsoluteUrl(course.detailPath),
        },
      ],
    },
  ];

  return (
    <Box bg={BRAND_PAPER} minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SeoHead
        title={`${course.title} | Enkode`}
        description={seoDescription}
        path={course.detailPath}
        image={course.image}
        structuredData={structuredData}
      />
      <SiteHeader backHref="/courses" backLabel="Back to Courses" />

      <Box py={PAGE_HERO_PAD} bg={SECTION_ALT_BG}>
        <Container maxW="6xl" px={CONTAINER_PX}>
          <HStack gap={2} mb={5} fontSize="sm" color={BRAND_MUTED} flexWrap="wrap">
            <Link as={NextLink} href="/" color={BRAND_MUTED} _hover={{ color: BRAND_TEXT, textDecoration: "none" }}>
              Home
            </Link>
            <Text>/</Text>
            <Link as={NextLink} href="/courses" color={BRAND_MUTED} _hover={{ color: BRAND_TEXT, textDecoration: "none" }}>
              Courses
            </Link>
            <Text>/</Text>
            <Text color={BRAND_TEXT} fontWeight={600}>
              {course.title}
            </Text>
          </HStack>
          <PageIntro
            badge="Cohort Details"
            title={course.title}
            description={seoDescription}
            align="left"
          />
        </Container>
      </Box>

      <Box py={PAGE_SECTION_PAD}>
        <Container maxW="6xl" px={CONTAINER_PX}>
          <SurfaceCard p={{ base: 6, md: 8 }}>
            <Stack gap={4}>
              <Heading size="md" fontFamily="'Sora', sans-serif">
                Offering Snapshot
              </Heading>
              <Text color={BRAND_MUTED}>Track: {course.track || "General"}</Text>
              <Text color={BRAND_MUTED}>Level: {course.level || "Beginner"}</Text>
              <Text color={BRAND_MUTED}>Dates: {datesLabel}</Text>
              <Text color={BRAND_MUTED}>Schedule: {scheduleLabel}</Text>
              <Text color={BRAND_MUTED}>Format: Live Online</Text>
              <Stack direction={{ base: "column", sm: "row" }} gap={3} pt={2}>
                <PrimaryCtaButton asChild>
                  {enrollExternal ? (
                    <a href={course.enrollHref} target="_blank" rel="noopener noreferrer">
                      Enroll Now
                    </a>
                  ) : (
                    <NextLink href={course.enrollHref}>Enroll Now</NextLink>
                  )}
                </PrimaryCtaButton>
                <SecondaryCtaButton asChild>
                  <NextLink href={`/request-info?program=${encodeURIComponent(course.title)}`}>Request Info</NextLink>
                </SecondaryCtaButton>
              </Stack>
              <Stack direction={{ base: "column", sm: "row" }} gap={3} pt={1}>
                <SecondaryCtaButton asChild>
                  <NextLink href="/free-sessions">Try a Free Session First</NextLink>
                </SecondaryCtaButton>
                <SecondaryCtaButton asChild>
                  <NextLink href="/summer-schedule-2026">See Summer Schedule</NextLink>
                </SecondaryCtaButton>
              </Stack>
            </Stack>
          </SurfaceCard>
        </Container>
      </Box>
    </Box>
  );
}
