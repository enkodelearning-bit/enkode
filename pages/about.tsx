import {
  Box,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { FaCheckCircle } from "react-icons/fa";
import { AccentCtaButton, SecondaryCtaButton } from "../components/CtaButtons";
import PageIntro from "../components/PageIntro";
import SeoHead from "../components/SeoHead";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import SurfaceCard from "../components/SurfaceCard";
import { toAbsoluteUrl } from "../lib/seo";
import { BRAND_ACCENT, BRAND_MUTED, BRAND_PAPER, BRAND_TEXT, SECTION_ALT_BG } from "../lib/brand";
import { CONTAINER_PX, PAGE_SECTION_PAD, SECTION_GRID_GAP } from "../lib/design-system";

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Enkode",
    description:
      "Learn how Enkode teaches coding through live, small-group, concept-first online classes for students.",
    url: toAbsoluteUrl("/about"),
    mainEntity: {
      "@type": "EducationalOrganization",
      name: "Enkode",
      url: toAbsoluteUrl("/"),
      email: "hello@enkodelearn.com",
    },
  };

  return (
    <Box bg={BRAND_PAPER} minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SeoHead
        title="About Enkode | Online Coding Classes for Kids"
        description="Learn about Enkode's concept-first approach to online coding classes, small-group teaching, and project-based learning for students."
        path="/about"
        structuredData={structuredData}
      />
      <SiteHeader />

      <Box py={PAGE_SECTION_PAD} bg={SECTION_ALT_BG}>
        <Container maxW="6xl" px={CONTAINER_PX}>
          <PageIntro
            badge="Online Programs"
            title="About Enkode"
            description="Enkode is a concept-first coding program that helps students reason clearly, build with purpose, and ship real projects. We are fully online right now, with live, small-group classes led by instructors."
          />
        </Container>
      </Box>

      <Box py={PAGE_SECTION_PAD} bg={BRAND_PAPER} id="mission">
        <Container maxW="6xl" px={CONTAINER_PX}>
          <Stack gap={4} maxW="3xl">
            <Heading size="lg" fontFamily="'Sora', sans-serif" fontWeight={800} color={BRAND_TEXT}>
              Our Mission
            </Heading>
            <Text color={BRAND_MUTED}>
              Help students develop real problem-solving ability through structured projects,
              clear instruction, and consistent feedback.
            </Text>
          </Stack>

          <SimpleGrid columns={{ base: 1, md: 3 }} gap={SECTION_GRID_GAP} mt={8}>
            {[
              {
                title: "Concept First",
                body: "Explain the idea before writing the code so it makes sense.",
              },
              {
                title: "Build with Intent",
                body: "Every lesson ties to a project that students can show and improve.",
              },
              {
                title: "Ship Real Work",
                body: "Students finish with projects they understand, not just copy.",
              },
            ].map((item) => (
              <SurfaceCard key={item.title} p={6}>
                <Heading size="md" fontFamily="'Sora', sans-serif" fontWeight={700} color={BRAND_TEXT} mb={2}>
                  {item.title}
                </Heading>
                <Text color={BRAND_MUTED}>{item.body}</Text>
              </SurfaceCard>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <Box py={PAGE_SECTION_PAD} bg={SECTION_ALT_BG} id="approach">
        <Container maxW="6xl" px={CONTAINER_PX}>
          <Stack gap={4} maxW="3xl">
            <Heading size="lg" fontFamily="'Sora', sans-serif" fontWeight={800} color={BRAND_TEXT}>
              How We Teach
            </Heading>
            <Text color={BRAND_MUTED}>
              Structured lessons, clear milestones, and hands-on practice so students can
              apply what they learn right away.
            </Text>
          </Stack>

          <Stack gap={3} mt={8}>
            {[
              "Live, instructor-led online sessions with real-time guidance",
              "Small groups so every student participates",
              "Project-based lessons that build confidence step by step",
              "Weekly feedback and progress check-ins",
            ].map((item) => (
              <HStack key={item} gap={3} align="flex-start">
                <Box as={FaCheckCircle} color={BRAND_ACCENT} mt="2px" />
                <Text color={BRAND_MUTED}>{item}</Text>
              </HStack>
            ))}
          </Stack>

          <Stack direction={{ base: "column", sm: "row" }} gap={4} mt={10} align={{ base: "stretch", sm: "flex-start" }}>
            <AccentCtaButton asChild size="lg" w={{ base: "full", sm: "auto" }}>
              <NextLink href="/request-info">Request Info</NextLink>
            </AccentCtaButton>
            <SecondaryCtaButton asChild size="lg" w={{ base: "full", sm: "auto" }}>
              <NextLink href="/courses">All Courses</NextLink>
            </SecondaryCtaButton>
          </Stack>
        </Container>
      </Box>

      <SiteFooter />
    </Box>
  );
}
