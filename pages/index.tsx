import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Button,
  Stack,
  HStack,
  Grid,
  GridItem,
} from "@chakra-ui/react";
import type { GetStaticProps } from "next";
import Image from "next/image";
import NextLink from "next/link";
import { useState } from "react";
import BlogCard from "../components/BlogCard";
import { AccentCtaButton, PrimaryCtaButton, SecondaryCtaButton } from "../components/CtaButtons";
import ProgramCard from "../components/ProgramCard";
import SeoHead from "../components/SeoHead";
import SectionHeader from "../components/SectionHeader";
import SiteHeader from "../components/SiteHeader";
import {
  BRAND_AMBER,
  BRAND_DARK,
  BRAND_PAPER,
  SECTION_ALT_BG,
  BRAND_ACCENT,
  BRAND_MUTED,
  BRAND_TEXT,
} from "../lib/brand";
import type { BlogPostPreview } from "../lib/blog";
import { CONTAINER_PX, SECTION_PAD } from "../lib/design-system";
import type { FreeSessionProgram, PaidCourseProgram } from "../lib/programs";
import { buildAgesLabel } from "../lib/programs";
import { toAbsoluteUrl } from "../lib/seo";
import {
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";
import SiteFooter from "../components/SiteFooter";

const studentProjects = [
  {
    title: "Snake Game",
    quote: "Built a classic arcade game with score tracking and speed levels.",
    tag: "Game",
    accent: BRAND_ACCENT,
  },
  {
    title: "Weather App",
    quote: "Designed a live forecast dashboard with location search and alerts.",
    tag: "App",
    accent: BRAND_AMBER,
  },
  {
    title: "Study Planner",
    quote: "Created a weekly planner with reminders, goals, and streaks.",
    tag: "Productivity",
    accent: BRAND_DARK,
  },
];

const parentFaqs = [
  {
    question: "What age ranges does Enkode support?",
    answer:
      "Most Enkode programs currently serve students ages 9-18. Each free session and course page shows the specific recommended age range so parents can quickly see what is the best fit.",
  },
  {
    question: "Does my child need prior coding experience?",
    answer:
      "No. Many students join with no prior coding background. We keep beginner pathways concept-first, explain ideas clearly, and help students build confidence before moving into more advanced work.",
  },
  {
    question: "Are classes online or in person?",
    answer:
      "Enkode is currently fully online. Classes are still live and instructor-led, which means students can ask questions in real time, get feedback, and stay actively involved throughout the session.",
  },
  {
    question: "What does my child need to join class?",
    answer:
      "In most cases, students just need a computer, internet connection, and a quiet place to join. If a class uses a specific tool like Blender or Tinkercad, we share that in advance so families can prepare easily.",
  },
  {
    question: "How large are the classes?",
    answer:
      "We keep classes small so students can participate, ask questions, and receive meaningful guidance. The goal is not to have students silently follow along in a large lecture.",
  },
  {
    question: "How are free sessions different from full courses?",
    answer:
      "Free sessions are short introductions that help students explore a topic and see whether they enjoy it. Full courses go deeper over multiple weeks with more guided practice, stronger concept-building, and larger projects.",
  },
];

const mentorNotes = [
  {
    title: "What students usually struggle with",
    body:
      "Many students can follow a tutorial step by step, but freeze when the prompt changes or they need to solve the next part on their own.",
    tone: "gold",
  },
  {
    title: "How we teach this differently",
    body:
      "We explain the concept in plain language first, practice the logic together, and then guide students into building something they can actually test and explain.",
    tone: "blue",
  },
] as const;

type HomeProps = {
  blogPosts: BlogPostPreview[];
  freeSessions: FreeSessionProgram[];
  paidCourses: PaidCourseProgram[];
};

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const { getFeaturedBlogPosts } = await import("../lib/blog");
  const { getProgramsContent } = await import("../lib/programs");
  const { freeSessions, paidCourses } = await getProgramsContent();

  return {
    props: {
      blogPosts: await getFeaturedBlogPosts(3),
      freeSessions,
      paidCourses,
    },
    revalidate: 60,
  };
};

export default function Home({ blogPosts, freeSessions, paidCourses }: HomeProps) {
  const [activeProject, setActiveProject] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(-1);
  const activeProjectData = studentProjects[activeProject];
  const heroFreeSession = freeSessions.find((session) => session.slug === "robotics") ?? freeSessions[0];
  const heroPaidCourse = paidCourses[0];
  const featuredFreeSessions = freeSessions.slice(0, 3);
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Enkode",
      url: toAbsoluteUrl("/"),
    },
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      name: "Enkode",
      url: toAbsoluteUrl("/"),
      email: "hello@enkodelearn.com",
      sameAs: ["https://instagram.com/enkodelearn"],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: parentFaqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <Box bg={BRAND_PAPER} minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SeoHead
        title="Online Coding Classes for Kids and Teens | Enkode"
        description="Live, small-group online coding classes where students build real problem-solving skills through projects, free sessions, and concept-first teaching."
        path="/"
        structuredData={structuredData}
      />
      <SiteHeader />

      <Box
        py={SECTION_PAD}
        bg="white"
        minH={{ base: "calc(100dvh - 72px)", md: "calc(100dvh - 84px)" }}
        display="flex"
        alignItems="center"
        position="relative"
        overflow="hidden"
        className="section-block section-hero section-grid-bg overlay-grid"
      >
        <Container maxW="7xl" px={CONTAINER_PX} position="relative" zIndex={1} w="full">
          <Grid templateColumns={{ base: "1fr", md: "1.1fr 0.9fr" }} gap={{ base: 10, md: 14 }} alignItems="center">
            <GridItem minW={0}>
              <Heading
                mt={4}
                lineHeight="1.1"
                fontFamily="'Sora', sans-serif"
                fontWeight={800}
                letterSpacing="-0.02em"
                fontSize={{
                  base: "1.45rem",
                  sm: "1.9rem",
                  md: "1.85rem",
                  lg: "2.15rem",
                  xl: "2.4rem",
                }}
              >
                <Box as="span" className="typing-text">
                  Learn to Think Like a Programmer
                </Box>
              </Heading>
              <Text fontSize={{ base: "md", md: "xl" }} fontWeight="semibold" color={BRAND_TEXT} mt={4}>
                Build real problem-solving skills.
              </Text>
              <Text fontSize={{ base: "sm", md: "lg" }} color={BRAND_MUTED} mt={3} maxW="xl">
                Live, small-group classes where students design and build real projects.
              </Text>
              <Stack direction={{ base: "column", sm: "row" }} gap={3} mt={6} align={{ base: "flex-start", sm: "flex-start" }}>
                <PrimaryCtaButton asChild size={{ base: "md", sm: "lg" }}>
                  <NextLink href="/summer-schedule-2026">Summer Schedule 2026</NextLink>
                </PrimaryCtaButton>
                <AccentCtaButton asChild size={{ base: "md", sm: "lg" }}>
                  <NextLink href="/courses">View Courses</NextLink>
                </AccentCtaButton>
              </Stack>
            </GridItem>
            <GridItem>
              <Box className="compare-grid">
                <Box className="compare-card is-detail hero-float">
                  <HStack gap={4} align="center">
                    <Box w={12} h={12} borderRadius="full" overflow="hidden" bg="blackAlpha.50">
                      <Image src="/logo.png" alt="Enkode Logo" width={48} height={48} />
                    </Box>
                    <Stack gap={1}>
                      <Text fontWeight="bold">ENKODE</Text>
                      <Text fontSize="sm" color={BRAND_MUTED}>Concept-first coding classes with real instructor feedback</Text>
                    </Stack>
                  </HStack>
                  <Box h="1px" bg="blackAlpha.200" my={4} />
                  <SimpleGrid columns={{ base: 1, sm: 2 }} gap={3}>
                    <Box>
                      <Text fontSize="xs" color={BRAND_MUTED}>Format</Text>
                      <Text fontWeight="bold">Live online</Text>
                    </Box>
                    <Box>
                      <Text fontSize="xs" color={BRAND_MUTED}>Class Size</Text>
                      <Text fontWeight="bold">6-10 students</Text>
                    </Box>
                    <Box>
                      <Text fontSize="xs" color={BRAND_MUTED}>Teaching Style</Text>
                      <Text fontWeight="bold">Concept-first</Text>
                    </Box>
                    <Box>
                      <Text fontSize="xs" color={BRAND_MUTED}>Outcome</Text>
                      <Text fontWeight="bold">Real projects</Text>
                    </Box>
                  </SimpleGrid>
                </Box>
              </Box>
            </GridItem>
          </Grid>
        </Container>
      </Box>

      <Box
        py={SECTION_PAD}
        bg={BRAND_PAPER}
        id="free-classes"
        className="section-block section-grid-bg"
      >
        <Container maxW="7xl" px={CONTAINER_PX} className="section-content">
          <SectionHeader
            title="Upcoming Free Sessions"
            subtitle="Short, hands-on classes so students can explore before enrolling."
            ctaLabel="Free Sessions"
            ctaHref="/free-sessions"
          />
          {featuredFreeSessions.length ? (
            <SimpleGrid
              columns={{ base: 1, md: 3 }}
              rowGap={{ base: 5, md: 5 }}
              columnGap={{ base: 5, md: 5 }}
              mt={6}
            >
              {featuredFreeSessions.map((item) => (
                <ProgramCard
                  key={item.slug}
                  image={item.image}
                  title={item.title}
                  programType="free"
                  eyebrow={buildAgesLabel(item.minAge, item.maxAge, item.ageRange)}
                  description={item.description}
                  metaLine={`Level: ${item.level}`}
                  secondaryAction={{
                    href: item.detailPath,
                    label: "Learn More",
                  }}
                  primaryAction={{
                    href: item.enrollHref,
                    label: "Enroll Now",
                  }}
                />
              ))}
            </SimpleGrid>
          ) : (
            <Box
              mt={6}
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
                No free sessions are active right now.
              </Text>
              <Text mt={2} color={BRAND_MUTED}>
                As soon as a current or upcoming free session is published, it will show here automatically.
              </Text>
            </Box>
          )}
        </Container>
      </Box>

      <Box
        py={{ base: 10, md: 12 }}
        bg={SECTION_ALT_BG}
        className="section-block section-grid-bg mentor-notes-band"
      >
        <Container maxW="7xl" px={CONTAINER_PX} className="section-content">
          <Stack gap={3} mb={8} maxW="2xl">
            <Text className="mentor-band-kicker">Mentor Notes</Text>
            <Heading size="lg" className="section-title">
              A quick look at how Enkode teaches
            </Heading>
          </Stack>

          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 5, md: 6 }}>
            {mentorNotes.map((note, index) => (
              <Box
                key={note.title}
                className={`mentor-note ${note.tone === "blue" ? "is-blue" : "is-gold"} ${index % 2 === 0 ? "is-tilt-left" : "is-tilt-right"}`}
              >
                <Box className="mentor-note-pin" aria-hidden="true" />
                <Text className="mentor-note-kicker">Instructor note</Text>
                <Heading size="md" className="mentor-note-title" mt={2}>
                  {note.title}
                </Heading>
                <Text className="mentor-note-body" mt={4}>
                  {note.body}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <Box
        py={SECTION_PAD}
        bg={BRAND_PAPER}
        id="paid-courses"
        className="section-block"
      >
        <Container maxW="7xl" px={CONTAINER_PX} className="section-content">
          <SectionHeader
            title="Explore All Courses at ENKODE"
            subtitle="Flexible, age-appropriate cohorts that help students build real skills, grow confidence, and ship projects."
            ctaLabel="All Courses"
            ctaHref="/courses"
          />
          {paidCourses.length ? (
            <SimpleGrid
              columns={{ base: 1, md: 3 }}
              rowGap={{ base: 5, md: 5 }}
              columnGap={{ base: 5, md: 5 }}
              mt={8}
            >
              {paidCourses.map((item) => (
                <ProgramCard
                  key={item.slug}
                  image={item.image}
                  title={item.title}
                  programType="cohort"
                  eyebrow={item.track}
                  description={item.blurb}
                  metaLine={`Level: ${item.level}`}
                  secondaryAction={
                    item.learnMoreHref || item.detailPath
                      ? { href: item.learnMoreHref || item.detailPath, label: "Learn More" }
                      : null
                  }
                  primaryAction={{
                    href: item.enrollHref,
                    label: "Enroll Now",
                  }}
                />
              ))}
            </SimpleGrid>
          ) : (
            <Box
              mt={8}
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
                No cohorts are active right now.
              </Text>
              <Text mt={2} color={BRAND_MUTED}>
                Current and upcoming cohorts will appear here automatically as soon as they are published.
              </Text>
            </Box>
          )}
        </Container>
      </Box>

      <Box
        py={SECTION_PAD}
        bg={SECTION_ALT_BG}
        id="projects"
        className="section-block section-grid-bg"
      >
        <Container maxW="7xl" px={CONTAINER_PX} className="section-content">
          <HStack className="projects-header" gap={4}>
            <Heading size="lg" className="section-title">
              Projects Built by{" "}
              <Box as="span" className="section-title-accent">
                Students
              </Box>
            </Heading>
            <HStack gap={3}>
              <Button
                variant="outline"
                className="projects-nav"
                aria-label="Previous project"
                onClick={() =>
                  setActiveProject((prev) => (prev - 1 + studentProjects.length) % studentProjects.length)
                }
              >
                <Box as={FaArrowLeft} />
              </Button>
              <Button
                variant="outline"
                className="projects-nav"
                aria-label="Next project"
                onClick={() => setActiveProject((prev) => (prev + 1) % studentProjects.length)}
              >
                <Box as={FaArrowRight} />
              </Button>
            </HStack>
          </HStack>

          <Box className="project-feature" mt={8}>
            <Grid templateColumns={{ base: "1fr", md: "1.05fr 1.3fr" }} gap={0}>
              <Box
                className="project-feature-image"
                style={{ ["--accent" as unknown as string]: activeProjectData.accent }}
              />
              <Box className="project-feature-body">
                <Text className="project-quote">&ldquo;{activeProjectData.quote}&rdquo;</Text>
                <Text fontWeight="bold" mt={6}>
                  {activeProjectData.title}
                </Text>
                <Text fontSize="sm" color={BRAND_MUTED}>
                  {activeProjectData.tag} project
                </Text>
              </Box>
            </Grid>
          </Box>
        </Container>
      </Box>

      <Box
        py={SECTION_PAD}
        bg={BRAND_PAPER}
        id="blog"
        className="section-block"
      >
        <Container maxW="7xl" px={CONTAINER_PX} className="section-content">
          <SectionHeader
            title={
              <>
                What&apos;s{" "}
                <Box as="span" className="section-title-accent">
                  Happening
                </Box>
              </>
            }
            ctaLabel="View All Posts"
            ctaHref="/blogs"
          />

          <SimpleGrid
            columns={{ base: 1, md: 3 }}
            rowGap={{ base: 5, md: 5 }}
            columnGap={{ base: 5, md: 5 }}
            mt={8}
          >
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} compact />
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <Box
        py={{ base: 10, md: 12 }}
        bg={SECTION_ALT_BG}
        id="faq"
        className="section-block section-grid-bg"
      >
        <Container maxW="7xl" px={CONTAINER_PX} className="section-content">
          <SectionHeader
            title={
              <>
                Parent{" "}
                <Box as="span" className="section-title-accent">
                  FAQ
                </Box>
              </>
            }
            subtitle="Clear answers about age ranges, beginner readiness, online learning, and what to expect before joining."
            ctaLabel="Request Info"
            ctaHref="/request-info"
          />

          <Box className="faq-list faq-list--full" mt={6}>
            {parentFaqs.map((item, index) => {
              const isOpen = openFaqIndex === index;
              const answerId = `parent-faq-answer-${index}`;

              return (
                <Box key={item.question} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenFaqIndex((prev) => (prev === index ? -1 : index))}
                  >
                    <span>{item.question}</span>
                    <span className="faq-indicator" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div id={answerId} className="faq-answer-wrap">
                    <div className="faq-answer-inner">
                      <p className="faq-answer">{item.answer}</p>
                    </div>
                  </div>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>

      <Box
        py={SECTION_PAD}
        bg={BRAND_PAPER}
        position="relative"
        overflow="hidden"
        className="section-block section-grid-bg"
      >
        <Container maxW="7xl" px={CONTAINER_PX} position="relative" zIndex={1} className="section-content">
          <Box className="journey-band">
            <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: 7, md: 10 }} alignItems="center">
              <Stack gap={5}>
                <Text className="journey-band-kicker">Start Here</Text>
                <Heading size="2xl" className="journey-band-title">
                  Start Your Coding Journey
                </Heading>
                <Text className="journey-band-copy">
                  A simple path for parents: begin with a free class, then move into a live cohort with the right level and pace.
                </Text>
                <Stack direction={{ base: "column", sm: "row" }} gap={4} align="stretch">
                  <PrimaryCtaButton asChild size="lg" w={{ base: "full", sm: "auto" }}>
                    <NextLink href={heroFreeSession?.detailPath ?? "/free-sessions"}>Join Free Class</NextLink>
                  </PrimaryCtaButton>
                  <SecondaryCtaButton
                    asChild
                    size="lg"
                    w={{ base: "full", sm: "auto" }}
                    bg="white"
                    borderColor="rgba(17, 24, 39, 0.16)"
                    color={BRAND_TEXT}
                    _hover={{ bg: "rgba(255,255,255,0.96)", borderColor: "rgba(17, 24, 39, 0.24)" }}
                  >
                    <NextLink href={heroPaidCourse?.enrollHref ?? "/request-info"}>Enroll in Cohort</NextLink>
                  </SecondaryCtaButton>
                </Stack>
              </Stack>

              <Box className="journey-steps" aria-hidden="true">
                <Box className="journey-step-card">
                  <Box className="journey-step-num">1</Box>
                  <Box>
                    <Text className="journey-step-label">Discover</Text>
                    <Text className="journey-step-text">{heroFreeSession?.title ?? "Try a free session"}</Text>
                  </Box>
                </Box>
                <Box className="journey-step-card">
                  <Box className="journey-step-num">2</Box>
                  <Box>
                    <Text className="journey-step-label">Choose Path</Text>
                    <Text className="journey-step-text">Pick level, schedule, and track that fits your child.</Text>
                  </Box>
                </Box>
                <Box className="journey-step-card">
                  <Box className="journey-step-num">3</Box>
                  <Box>
                    <Text className="journey-step-label">Build</Text>
                    <Text className="journey-step-text">{heroPaidCourse?.title ?? "Join a live cohort"} and create real projects.</Text>
                  </Box>
                </Box>
              </Box>
            </SimpleGrid>
          </Box>
        </Container>
      </Box>

      <SiteFooter />

      <style jsx global>{`
        .section-block {
          position: relative;
        }

        .section-grid-bg {
          position: relative;
          overflow: hidden;
        }

        .section-grid-bg::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(to right, rgba(32, 39, 53, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(32, 39, 53, 0.06) 1px, transparent 1px);
          background-size: 90px 90px;
          opacity: 0.35;
          pointer-events: none;
        }

        .section-hero.section-grid-bg::before {
          background-size: 84px 84px;
          opacity: 0.42;
          animation: hero-grid-pan 28s linear infinite;
        }

        .section-hero.overlay-grid::after {
          content: "";
          position: absolute;
          inset: 0;
          background-color: rgba(255, 255, 255, 0.92);
          background:
            linear-gradient(180deg, rgba(17, 24, 39, 0.04), rgba(17, 24, 39, 0.02)),
            repeating-linear-gradient(90deg, rgba(17, 24, 39, 0.1) 0 2px, transparent 2px 40px),
            repeating-linear-gradient(0deg, rgba(17, 24, 39, 0.1) 0 2px, transparent 2px 40px),
            radial-gradient(circle at 14% 24%, rgba(17, 24, 39, 0.16) 0 2px, transparent 2px),
            radial-gradient(circle at 36% 58%, rgba(17, 24, 39, 0.14) 0 2px, transparent 2px),
            radial-gradient(circle at 74% 28%, rgba(17, 24, 39, 0.13) 0 2px, transparent 2px),
            radial-gradient(circle at 86% 70%, rgba(17, 24, 39, 0.12) 0 2px, transparent 2px);
          background-size:
            auto,
            auto,
            auto,
            100% 100%,
            100% 100%,
            auto,
            auto,
            auto,
            auto;
          opacity: 1;
          pointer-events: none;
          z-index: 0;
          animation: hero-grid-pulse 16s ease-in-out infinite alternate;
        }

        .section-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .section-cta {
          border-radius: 10px;
          border-color: rgba(91, 95, 239, 0.24);
          color: ${BRAND_ACCENT};
          font-weight: 600;
          align-self: flex-start;
        }

        .section-cta:hover {
          background: rgba(91, 95, 239, 0.06);
        }

        .section-content {
          position: relative;
          z-index: 1;
          padding-bottom: 10px;
        }

        .journey-band {
          border-radius: 26px;
          border: 1px solid rgba(17, 24, 39, 0.12);
          background:
            radial-gradient(circle at 92% 8%, rgba(91, 95, 239, 0.1), transparent 34%),
            radial-gradient(circle at 6% 100%, rgba(255, 122, 24, 0.08), transparent 38%),
            linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(245, 249, 255, 0.98) 100%);
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
          padding: clamp(1.3rem, 3vw, 2.2rem);
          max-width: 1020px;
          margin: 0 auto;
        }

        .journey-band-kicker {
          font-size: 0.76rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: ${BRAND_ACCENT};
        }

        .journey-band-title {
          font-family: "Sora", sans-serif;
          color: ${BRAND_TEXT};
          font-size: clamp(1.75rem, 3vw, 2.45rem);
          line-height: 1.08;
          letter-spacing: -0.02em;
        }

        .journey-band-copy {
          color: ${BRAND_MUTED};
          max-width: 52ch;
          line-height: 1.8;
          font-size: 1rem;
        }

        .journey-steps {
          display: grid;
          gap: 12px;
        }

        .journey-step-card {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 12px;
          align-items: start;
          border: 1px solid rgba(17, 24, 39, 0.12);
          background: white;
          border-radius: 16px;
          padding: 12px 14px;
          box-shadow: 0 10px 20px rgba(15, 23, 42, 0.06);
        }

        .journey-step-num {
          width: 28px;
          height: 28px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.8rem;
          color: ${BRAND_ACCENT};
          background: rgba(91, 95, 239, 0.12);
          border: 1px solid rgba(91, 95, 239, 0.2);
          flex-shrink: 0;
        }

        .journey-step-label {
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: ${BRAND_MUTED};
        }

        .journey-step-text {
          margin-top: 3px;
          font-size: 0.95rem;
          line-height: 1.6;
          color: ${BRAND_TEXT};
          font-weight: 600;
        }

        @media (min-width: 768px) {
          .section-content {
            padding-bottom: 14px;
          }
        }

        .journey-cta {
          position: relative;
          overflow: hidden;
          border-radius: 34px;
          padding: clamp(1.85rem, 3.6vw, 3rem);
          background:
            radial-gradient(circle at 12% 18%, rgba(255, 122, 24, 0.14), transparent 24%),
            radial-gradient(circle at 86% 16%, rgba(91, 95, 239, 0.16), transparent 26%),
            radial-gradient(circle at 74% 78%, rgba(34, 199, 169, 0.12), transparent 24%),
            linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 255, 0.97) 46%, rgba(238, 242, 255, 0.96) 100%);
          border: 1px solid rgba(17, 24, 39, 0.08);
          box-shadow:
            0 28px 60px rgba(15, 23, 42, 0.10),
            inset 0 1px 0 rgba(255, 255, 255, 0.7);
        }

        .journey-cta::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to right, rgba(17, 24, 39, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(17, 24, 39, 0.04) 1px, transparent 1px);
          background-size: 64px 64px;
          opacity: 0.22;
          pointer-events: none;
        }

        .journey-cta-copy {
          position: relative;
          z-index: 1;
        }

        .journey-kicker {
          font-size: 0.74rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-weight: 800;
          color: ${BRAND_ACCENT};
        }

        .journey-title {
          color: ${BRAND_TEXT};
          font-size: clamp(1.95rem, 3vw, 2.8rem);
          line-height: 1.04;
          max-width: 14ch;
        }

        .journey-copy {
          max-width: 34rem;
          color: rgba(255, 255, 255, 0.82);
          font-size: clamp(0.98rem, 1.2vw, 1.05rem);
          line-height: 1.82;
        }

        .journey-chip {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.58rem 0.84rem;
          border-radius: 999px;
          font-size: 0.74rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-weight: 700;
          color: ${BRAND_TEXT};
          background: rgba(255, 255, 255, 0.74);
          border: 1px solid rgba(17, 24, 39, 0.08);
          backdrop-filter: blur(10px);
        }

        .journey-visual {
          position: relative;
          z-index: 1;
          min-height: 330px;
          border-radius: 28px;
          overflow: hidden;
          background: linear-gradient(180deg, rgba(255,255,255,0.86) 0%, rgba(248,250,255,0.78) 100%);
          border: 1px solid rgba(17, 24, 39, 0.08);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.7),
            0 16px 36px rgba(15, 23, 42, 0.08);
        }

        .journey-visual-grid {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to right, rgba(17,24,39,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(17,24,39,0.05) 1px, transparent 1px);
          background-size: 44px 44px;
          opacity: 0.3;
          animation: grid-drift 20s linear infinite;
        }

        .journey-orbit {
          position: absolute;
          border-radius: 999px;
          border: 1px solid rgba(17, 24, 39, 0.12);
        }

        .journey-orbit-one {
          inset: 28px;
          animation: slow-spin 18s linear infinite;
        }

        .journey-orbit-two {
          inset: 64px 44px;
          border-style: dashed;
          animation: slow-spin-reverse 22s linear infinite;
        }

        .journey-node {
          position: absolute;
          min-width: 132px;
          padding: 14px 16px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid rgba(17, 24, 39, 0.08);
          box-shadow: 0 16px 30px rgba(15, 23, 42, 0.10);
          backdrop-filter: blur(12px);
        }

        .journey-node-start {
          top: 48px;
          left: 30px;
          animation: float-card 6s ease-in-out infinite;
        }

        .journey-node-middle {
          top: 124px;
          right: 34px;
          animation: float-card 6.8s ease-in-out infinite 0.8s;
        }

        .journey-node-end {
          bottom: 38px;
          left: 94px;
          animation: float-card 7.2s ease-in-out infinite 1.2s;
        }

        .journey-node-label {
          font-size: 0.72rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 800;
          color: ${BRAND_ACCENT};
        }

        .journey-node-text {
          margin-top: 4px;
          color: ${BRAND_TEXT};
          font-weight: 700;
          font-family: "Sora", sans-serif;
        }

        .journey-connector {
          position: absolute;
          height: 2px;
          background: linear-gradient(90deg, rgba(34, 199, 169, 0.28), rgba(91, 95, 239, 0.42), rgba(255, 122, 24, 0.28));
          transform-origin: left center;
          opacity: 0.8;
        }

        .connector-one {
          width: 145px;
          top: 116px;
          left: 142px;
          transform: rotate(18deg);
        }

        .connector-two {
          width: 148px;
          top: 212px;
          left: 156px;
          transform: rotate(-28deg);
        }

        .journey-signal {
          position: absolute;
          width: 10px;
          height: 10px;
          border-radius: 999px;
          background: #ff7a18;
          box-shadow: 0 0 0 0 rgba(255, 122, 24, 0.34);
          animation: signal-ping 2.8s ease-out infinite;
        }

        .journey-signal-one {
          top: 58px;
          right: 76px;
        }

        .journey-signal-two {
          top: 180px;
          left: 70px;
          animation-delay: 0.6s;
        }

        .journey-signal-three {
          bottom: 64px;
          right: 80px;
          animation-delay: 1.2s;
        }

        .journey-pulse {
          position: absolute;
          top: 106px;
          left: 146px;
          width: 14px;
          height: 14px;
          border-radius: 999px;
          background: ${BRAND_ACCENT};
          box-shadow:
            0 0 0 5px rgba(91, 95, 239, 0.12),
            0 0 24px rgba(91, 95, 239, 0.32);
          animation: journey-pulse 4.6s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }

        .typing-text {
          display: inline-block;
          white-space: nowrap;
          overflow: hidden;
          border-right: 2px solid ${BRAND_ACCENT};
          padding-right: 0.14em;
          width: 0;
          max-width: 100%;
          animation: typing-loop 6.8s steps(34, end) 0.6s infinite;
        }

        .compare-grid {
          display: grid;
          gap: 16px;
        }

        .compare-card {
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 246, 241, 0.98) 100%);
          border-radius: 16px;
          border: 1px solid rgba(29, 58, 69, 0.09);
          padding: 16px;
          box-shadow: 0 14px 28px rgba(29, 58, 69, 0.08);
        }

        .compare-card.is-detail {
          border: 2px solid rgba(91, 95, 239, 0.2);
          box-shadow: 0 16px 32px rgba(29, 58, 69, 0.12);
        }

        .hero-float {
          position: relative;
          animation: heroFloat 7s ease-in-out infinite;
        }

        .hero-float::after {
          content: "";
          position: absolute;
          inset: -16px;
          border-radius: 22px;
          border: 1px solid rgba(91, 95, 239, 0.1);
          box-shadow: 0 18px 32px rgba(29, 58, 69, 0.1);
          z-index: -1;
          opacity: 0.9;
        }

        @keyframes heroFloat {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }

        .mentor-notes-band {
          position: relative;
        }

        .mentor-band-kicker {
          font-size: 0.78rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-weight: 700;
          color: ${BRAND_ACCENT};
        }

        .mentor-note {
          position: relative;
          border-radius: 22px;
          border: 1px solid rgba(15, 23, 42, 0.08);
          padding: 28px 24px 24px;
          box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08);
          overflow: hidden;
        }

        .mentor-note::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px);
          background-size: 100% 28px;
          opacity: 0.45;
          pointer-events: none;
        }

        .mentor-note.is-gold {
          background: linear-gradient(180deg, #fff0c8 0%, #fffaf0 100%);
        }

        .mentor-note.is-blue {
          background: linear-gradient(180deg, #eefcf8 0%, #ffffff 100%);
        }

        .mentor-note.is-tilt-left {
          transform: rotate(-1.1deg);
        }

        .mentor-note.is-tilt-right {
          transform: rotate(1deg);
        }

        .mentor-note-pin {
          position: absolute;
          top: 14px;
          right: 18px;
          width: 14px;
          height: 14px;
          border-radius: 999px;
          background: ${BRAND_ACCENT};
          box-shadow: 0 3px 8px rgba(15, 23, 42, 0.18);
          z-index: 1;
        }

        .mentor-note-pin::after {
          content: "";
          position: absolute;
          top: 4px;
          left: 4px;
          width: 4px;
          height: 4px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.75);
        }

        .mentor-note-kicker {
          position: relative;
          z-index: 1;
          font-size: 0.72rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-weight: 700;
          color: ${BRAND_MUTED};
        }

        .mentor-note-title {
          position: relative;
          z-index: 1;
          font-family: "Caveat", cursive;
          font-size: clamp(1.75rem, 2.4vw, 2.35rem);
          line-height: 1.05;
          font-weight: 700;
          color: ${BRAND_TEXT};
        }

        .mentor-note-body {
          position: relative;
          z-index: 1;
          color: ${BRAND_MUTED};
          font-size: 1rem;
          line-height: 1.8;
          max-width: 32rem;
        }

        .projects-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .section-title {
          font-family: "Sora", sans-serif;
          font-weight: 800;
          color: ${BRAND_TEXT};
          letter-spacing: -0.01em;
        }

        .section-title-accent {
          font-style: italic;
          font-weight: 600;
          color: ${BRAND_ACCENT};
        }

        .faq-list {
          display: grid;
          gap: 10px;
        }

        .faq-list--full {
          width: 100%;
        }

        .faq-item {
          background: white;
          border: 1px solid rgba(29, 58, 69, 0.1);
          border-radius: 16px;
          box-shadow: 0 10px 20px rgba(29, 58, 69, 0.05);
          overflow: hidden;
          transition:
            border-color 0.26s ease,
            box-shadow 0.34s ease,
            transform 0.34s ease;
        }

        .faq-item.is-open {
          border-color: rgba(91, 95, 239, 0.16);
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.065);
          transform: translateY(-1px);
        }

        .faq-question {
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          width: 100%;
          background: transparent;
          border: 0;
          padding: 13px 16px;
          font-family: "Sora", sans-serif;
          font-size: 0.95rem;
          font-weight: 700;
          color: ${BRAND_TEXT};
          text-align: left;
          transition: background 0.22s ease;
        }

        .faq-question:hover {
          background: rgba(91, 95, 239, 0.04);
        }

        .faq-indicator {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 26px;
          height: 26px;
          border-radius: 999px;
          background: rgba(91, 95, 239, 0.08);
          color: ${BRAND_ACCENT};
          font-size: 1rem;
          line-height: 1;
          transition:
            transform 0.42s cubic-bezier(0.16, 1, 0.3, 1),
            background 0.24s ease,
            color 0.24s ease;
        }

        .faq-item.is-open .faq-indicator {
          transform: rotate(45deg);
          background: rgba(91, 95, 239, 0.14);
        }

        .faq-answer-wrap {
          max-height: 0;
          opacity: 0;
          overflow: hidden;
          transition:
            max-height 0.46s cubic-bezier(0.16, 1, 0.3, 1),
            opacity 0.24s ease;
        }

        .faq-item.is-open .faq-answer-wrap {
          max-height: 220px;
          opacity: 1;
        }

        .faq-answer-inner {
          overflow: hidden;
        }

        .faq-answer {
          margin: 0;
          padding: 0 16px 16px;
          color: ${BRAND_MUTED};
          line-height: 1.7;
          font-size: 0.93rem;
          opacity: 0;
          transform: translateY(-4px);
          transition:
            opacity 0.24s ease,
            transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .faq-item.is-open .faq-answer {
          opacity: 1;
          transform: translateY(0);
        }

        .projects-nav {
          width: 40px;
          height: 40px;
          border-radius: 999px;
          border-color: rgba(91, 95, 239, 0.22);
          color: ${BRAND_ACCENT};
          padding: 0;
        }

        .projects-nav:hover {
          background: rgba(91, 95, 239, 0.06);
        }

        .project-feature {
          background: white;
          border-radius: 22px;
          border: 1px solid rgba(29, 58, 69, 0.1);
          box-shadow: 0 18px 36px rgba(29, 58, 69, 0.08);
          overflow: hidden;
        }

        .project-feature-image {
          min-height: 240px;
          background:
            linear-gradient(135deg, rgba(34, 199, 169, 0.12), transparent 60%),
            radial-gradient(circle at 25% 20%, color-mix(in srgb, var(--accent) 40%, transparent), transparent 55%),
            repeating-linear-gradient(120deg, rgba(29, 58, 69, 0.04) 0, rgba(29, 58, 69, 0.04) 2px, transparent 2px, transparent 12px);
          background-size: cover;
        }

        .project-feature-body {
          padding: 32px 36px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .project-quote {
          font-size: clamp(1.2rem, 2.2vw, 2rem);
          line-height: 1.5;
          font-style: italic;
          color: ${BRAND_TEXT};
        }

        @media (max-width: 768px) {
          .section-hero {
            min-height: auto !important;
          }

          .typing-text {
            white-space: normal;
            width: auto;
            overflow: visible;
            border-right: 0;
            padding-right: 0;
            animation: none;
            max-width: 100%;
          }

          .journey-cta {
            border-radius: 28px;
            padding: 22px 20px;
          }

          .journey-title {
            max-width: none;
          }

          .journey-copy {
            font-size: 0.96rem;
            line-height: 1.8;
          }

          .journey-visual {
            min-height: 240px;
          }

          .journey-node {
            min-width: 116px;
            padding: 12px 14px;
          }

          .journey-node-start {
            top: 28px;
            left: 18px;
          }

          .journey-node-middle {
            top: 102px;
            right: 18px;
          }

          .journey-node-end {
            bottom: 22px;
            left: 42px;
          }

          .connector-one {
            width: 118px;
            top: 94px;
            left: 104px;
          }

          .connector-two {
            width: 120px;
            top: 184px;
            left: 118px;
          }

          .mentor-note {
            transform: none;
            padding: 24px 20px 22px;
          }

          .project-feature-body {
            padding: 28px 24px;
          }

          .hero-float {
            animation: none;
          }

          .hero-float::after {
            inset: -8px;
          }

          .compare-card {
            padding: 14px;
          }

          .projects-nav {
            width: 36px;
            height: 36px;
          }
        }

        @keyframes hero-grid-pan {
          0% { background-position: 0 0, 0 0; }
          100% { background-position: 24px 18px, 24px 18px; }
        }

        @keyframes hero-grid-pulse {
          0% {
            opacity: 0.9;
            transform: scale(1);
          }
          100% {
            opacity: 1;
            transform: scale(1.015);
          }
        }

        @keyframes typing-loop {
          0% { width: 0; }
          40% { width: 34ch; }
          80% { width: 34ch; }
          100% { width: 0; }
        }

        @keyframes grid-drift {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-22px, -22px, 0); }
        }

        @keyframes slow-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes slow-spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes float-card {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        @keyframes signal-ping {
          0% { box-shadow: 0 0 0 0 rgba(91, 95, 239, 0.34); }
          80% { box-shadow: 0 0 0 18px rgba(91, 95, 239, 0); }
          100% { box-shadow: 0 0 0 0 rgba(91, 95, 239, 0); }
        }

        @keyframes journey-pulse {
          0% {
            transform: translate(0, 0) scale(0.92);
            opacity: 0.35;
          }
          18% {
            transform: translate(136px, 48px) scale(1);
            opacity: 1;
          }
          56% {
            transform: translate(102px, 128px) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(0, 0) scale(0.92);
            opacity: 0.35;
          }
        }
      `}</style>
    </Box>
  );
}
