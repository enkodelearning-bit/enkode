import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Button,
  Stack,
  HStack,
  Link,
  Grid,
  GridItem,
  Menu,
} from "@chakra-ui/react";
import type { GetStaticProps } from "next";
import Image from "next/image";
import NextLink from "next/link";
import { useState } from "react";
import BlogCard from "../components/BlogCard";
import { AccentCtaButton, HeaderPrimaryButton, HeaderSecondaryButton, PrimaryCtaButton, SecondaryCtaButton } from "../components/CtaButtons";
import EyebrowBadge from "../components/EyebrowBadge";
import SeoHead from "../components/SeoHead";
import SectionHeader from "../components/SectionHeader";
import {
  BRAND_DARK,
  SECTION_ALT_BG,
  BRAND_ACCENT,
  BRAND_TEAL,
} from "../lib/brand";
import type { BlogPostPreview } from "../lib/blog";
import { CONTAINER_PX, SECTION_PAD } from "../lib/design-system";
import type { FreeSessionProgram, PaidCourseProgram } from "../lib/programs";
import { toAbsoluteUrl } from "../lib/seo";
import {
  FaChevronDown,
  FaBars,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";
import SiteFooter from "../components/SiteFooter";

const studentProjects = [
  {
    title: "Snake Game",
    quote: "Built a classic arcade game with score tracking and speed levels.",
    tag: "Game",
    accent: "#38BDF8",
  },
  {
    title: "Weather App",
    quote: "Designed a live forecast dashboard with location search and alerts.",
    tag: "App",
    accent: "#F59E0B",
  },
  {
    title: "Study Planner",
    quote: "Created a weekly planner with reminders, goals, and streaks.",
    tag: "Productivity",
    accent: "#A855F7",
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

const TopBar = ({
  heroFreeSessionHref,
  heroPaidCourseEnrollHref,
}: {
  heroFreeSessionHref: string;
  heroPaidCourseEnrollHref: string;
}) => {
  const menuContentProps = {
    bg: "white",
    borderColor: "blackAlpha.200",
    boxShadow: "md",
    p: 1,
    color: "#1F2A37",
    minW: "220px",
    maxW: "calc(100vw - 1.5rem)",
    maxH: { base: "70vh", md: "unset" },
    overflowY: "auto" as const,
  };

  return (
    <Box bg={BRAND_DARK} borderBottom="1px solid" borderColor="blackAlpha.200">
      <Container maxW="7xl" py={{ base: 3, md: 4 }} px={CONTAINER_PX}>
        <HStack gap={{ base: 3, md: 6 }} align="center">
          <Link as={NextLink} href="/" _hover={{ textDecoration: "none" }} flex="1" minW={0}>
            <HStack gap={{ base: 2, md: 3 }} minW={0}>
            <Box
              w={{ base: 10, md: 12 }}
              h={{ base: 10, md: 12 }}
              borderRadius="full"
              bg="white"
              display="flex"
              alignItems="center"
              justifyContent="center"
              overflow="hidden"
              boxShadow="0 8px 18px rgba(0,0,0,0.2)"
            >
              <Image
                src="/logo.png"
                alt="Enkode Logo"
                width={48}
                height={48}
                style={{ borderRadius: "999px", objectFit: "cover" }}
              />
            </Box>
            <Text
              fontWeight="bold"
              letterSpacing="wide"
              color="white"
              fontSize={{ base: "sm", md: "md" }}
              lineClamp={1}
            >
              ENKODE
            </Text>
          </HStack>
        </Link>

        <HStack gap={6} flex="1" justify="center" display={{ base: "none", md: "flex" }}>
          <Menu.Root>
            <Menu.Trigger asChild>
              <Button
                variant="ghost"
                color="white"
                _hover={{ bg: "whiteAlpha.200" }}
                _active={{ bg: "whiteAlpha.300" }}
              >
                <HStack as="span" gap={2} display="inline-flex">
                  <Text as="span">Courses</Text>
                  <Box as={FaChevronDown} fontSize="0.8em" />
                </HStack>
              </Button>
            </Menu.Trigger>
            <Menu.Positioner>
              <Menu.Content {...menuContentProps}>
                <Menu.Item value="free-sessions" asChild>
                  <Link as={NextLink} href="/#free-classes" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                    Free Sessions
                  </Link>
                </Menu.Item>
                <Menu.Item value="paid-courses" asChild>
                  <Link as={NextLink} href="/courses#paid-courses" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                    Paid Courses
                  </Link>
                </Menu.Item>
              </Menu.Content>
            </Menu.Positioner>
          </Menu.Root>
          <Menu.Root>
            <Menu.Trigger asChild>
              <Button
                variant="ghost"
                color="white"
                _hover={{ bg: "whiteAlpha.200" }}
                _active={{ bg: "whiteAlpha.300" }}
              >
                <HStack as="span" gap={2} display="inline-flex">
                  <Text as="span">About Us</Text>
                  <Box as={FaChevronDown} fontSize="0.8em" />
                </HStack>
              </Button>
            </Menu.Trigger>
            <Menu.Positioner>
              <Menu.Content {...menuContentProps}>
                <Menu.Item value="about" asChild>
                  <Link as={NextLink} href="/about" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                    About Enkode
                  </Link>
                </Menu.Item>
                <Menu.Item value="approach" asChild>
                  <Link as={NextLink} href="/about#approach" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                    Our Approach
                  </Link>
                </Menu.Item>
              </Menu.Content>
            </Menu.Positioner>
          </Menu.Root>
          <Menu.Root>
            <Menu.Trigger asChild>
              <Button
                variant="ghost"
                color="white"
                _hover={{ bg: "whiteAlpha.200" }}
                _active={{ bg: "whiteAlpha.300" }}
              >
                <HStack as="span" gap={2} display="inline-flex">
                  <Text as="span">Contact</Text>
                  <Box as={FaChevronDown} fontSize="0.8em" />
                </HStack>
              </Button>
            </Menu.Trigger>
            <Menu.Positioner>
              <Menu.Content {...menuContentProps}>
                <Menu.Item value="contact" asChild>
                  <Link as={NextLink} href="/contact" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                    Contact Us
                  </Link>
                </Menu.Item>
                <Menu.Item value="request-info" asChild>
                  <Link as={NextLink} href="/request-info" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                    Request Info
                  </Link>
                </Menu.Item>
              </Menu.Content>
            </Menu.Positioner>
          </Menu.Root>
        </HStack>

        <HStack gap={3} flex="1" justify="flex-end">
          <HStack gap={3} display={{ base: "none", md: "flex" }}>
            <HeaderPrimaryButton asChild>
              <NextLink href="/request-info">Enroll Now</NextLink>
            </HeaderPrimaryButton>
            <HeaderSecondaryButton asChild>
              <NextLink href="/request-info">Request Info</NextLink>
            </HeaderSecondaryButton>
          </HStack>
          <Box display={{ base: "block", md: "none" }}>
            <Menu.Root>
              <Menu.Trigger asChild>
                <Button
                  variant="ghost"
                  color="white"
                  _hover={{ bg: "whiteAlpha.200" }}
                  minW="44px"
                  h="44px"
                  aria-label="Open navigation"
                >
                  <Box as={FaBars} />
                </Button>
              </Menu.Trigger>
              <Menu.Positioner>
                <Menu.Content {...menuContentProps}>
                  <Menu.Item value="free-sessions-mobile" asChild>
                    <Link as={NextLink} href="/#free-classes" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                      Free Sessions
                    </Link>
                  </Menu.Item>
                  <Menu.Item value="paid-courses-mobile" asChild>
                    <Link as={NextLink} href="/courses#paid-courses" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                      Paid Courses
                    </Link>
                  </Menu.Item>
                  <Menu.Item value="about-mobile" asChild>
                    <Link as={NextLink} href="/about" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                      About Enkode
                    </Link>
                  </Menu.Item>
                  <Menu.Item value="approach-mobile" asChild>
                    <Link as={NextLink} href="/about#approach" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                      Our Approach
                    </Link>
                  </Menu.Item>
                  <Menu.Item value="projects-mobile" asChild>
                    <Link as={NextLink} href="#projects" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                      Student Projects
                    </Link>
                  </Menu.Item>
                  <Menu.Item value="contact-mobile" asChild>
                    <Link as={NextLink} href="/contact" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                      Contact Us
                    </Link>
                  </Menu.Item>
                  <Menu.Item value="request-info-mobile" asChild>
                    <Link as={NextLink} href="/request-info" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                      Request Info
                    </Link>
                  </Menu.Item>
                  <Menu.Item value="join-free-class" asChild>
                    <Link as={NextLink} href={heroFreeSessionHref} color="#1F2A37" _hover={{ bg: "gray.100" }}>
                      Join Free Class
                    </Link>
                  </Menu.Item>
                  <Menu.Item value="enroll-cohort" asChild>
                    <Link as={NextLink} href={heroPaidCourseEnrollHref} color="#1F2A37" _hover={{ bg: "gray.100" }}>
                      Enroll in Cohort
                    </Link>
                  </Menu.Item>
                </Menu.Content>
              </Menu.Positioner>
            </Menu.Root>
          </Box>
        </HStack>
        </HStack>
      </Container>
    </Box>
  );
};

const FreeClassCard = ({
  title,
  level,
  image,
  detailPath,
  enrollHref,
  cardBadgeLabel,
}: FreeSessionProgram) => (
  <Box className="paid-card free-card">
    <Box className="paid-card-media">
      <Image src={image} alt={title} width={800} height={500} />
      {cardBadgeLabel ? <Box className="paid-card-badge is-free">{cardBadgeLabel}</Box> : null}
    </Box>
    <Box className="paid-card-panel">
      <Heading size="md" mt={1} fontFamily="'Sora', sans-serif">
        {title}
      </Heading>
      <Text fontSize="sm" color="gray.600" mt={2}>
        Level: {level}
      </Text>
      <Stack direction={{ base: "column", sm: "row" }} gap={3} className="paid-card-actions" align="stretch">
        <SecondaryCtaButton asChild size="sm" flex={{ base: undefined, sm: "1 1 140px" }} w={{ base: "full", sm: "auto" }}>
          <NextLink href={detailPath}>Learn More</NextLink>
        </SecondaryCtaButton>
        <PrimaryCtaButton asChild size="sm" flex={{ base: undefined, sm: "1 1 140px" }} w={{ base: "full", sm: "auto" }}>
          <NextLink href={enrollHref}>Enroll Now</NextLink>
        </PrimaryCtaButton>
      </Stack>
    </Box>
  </Box>
);

const PaidCourseCard = ({
  title,
  level,
  track,
  blurb,
  image,
  enrollHref,
  learnMoreHref,
}: PaidCourseProgram) => (
  <Box className="paid-card">
    <Box className="paid-card-media">
      <Image src={image} alt={title} width={900} height={700} />
    </Box>
    <Box className="paid-card-panel">
      <Text className="paid-card-track">{track}</Text>
      <Heading size="md" fontFamily="'Sora', sans-serif" mt={1}>
        {title}
      </Heading>
      <Text fontSize="sm" color="gray.600" mt={2}>
        {blurb}
      </Text>
      <Text fontSize="xs" color="gray.500" mt={4}>
        Level: {level}
      </Text>
      <Stack direction={{ base: "column", sm: "row" }} gap={3} className="paid-card-actions" align="stretch">
        {learnMoreHref ? (
          <SecondaryCtaButton asChild size="sm" flex={{ base: undefined, sm: "1 1 140px" }} w={{ base: "full", sm: "auto" }}>
            <NextLink href={learnMoreHref}>Learn More</NextLink>
          </SecondaryCtaButton>
        ) : (
          <SecondaryCtaButton
            size="sm"
            disabled
            flex={{ base: undefined, sm: "1 1 140px" }}
            w={{ base: "full", sm: "auto" }}
            _disabled={{ opacity: 0.5, cursor: "not-allowed" }}
          >
            Learn More
          </SecondaryCtaButton>
        )}
        <PrimaryCtaButton asChild size="sm" flex={{ base: undefined, sm: "1 1 140px" }} w={{ base: "full", sm: "auto" }}>
          <NextLink href={enrollHref}>Enroll Now</NextLink>
        </PrimaryCtaButton>
      </Stack>
    </Box>
  </Box>
);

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
      blogPosts: getFeaturedBlogPosts(3),
      freeSessions,
      paidCourses,
    },
    revalidate: 60,
  };
};

export default function Home({ blogPosts, freeSessions, paidCourses }: HomeProps) {
  const [activeProject, setActiveProject] = useState(0);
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
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SeoHead
        title="Enkode | Online Coding Classes for Kids and Teens"
        description="Live, small-group online coding classes where students build real problem-solving skills through projects, free sessions, and concept-first teaching."
        path="/"
        structuredData={structuredData}
      />
      <TopBar
        heroFreeSessionHref={heroFreeSession?.detailPath ?? "/free-sessions"}
        heroPaidCourseEnrollHref={heroPaidCourse?.enrollHref ?? "/request-info"}
      />

      <Box
        py={SECTION_PAD}
        bg={SECTION_ALT_BG}
        minH={{ base: "calc(100dvh - 72px)", md: "calc(100dvh - 84px)" }}
        display="flex"
        alignItems="center"
        position="relative"
        overflow="hidden"
        className="section-block section-hero section-grid-bg"
      >
        <Container maxW="7xl" px={CONTAINER_PX} position="relative" zIndex={1} w="full">
          <Grid templateColumns={{ base: "1fr", md: "1.1fr 0.9fr" }} gap={{ base: 10, md: 14 }} alignItems="center">
            <GridItem minW={0}>
              <EyebrowBadge>Live Classes</EyebrowBadge>
              <Heading
                mt={4}
                lineHeight="1.1"
                fontFamily="'Sora', sans-serif"
                fontWeight={800}
                letterSpacing="-0.02em"
                fontSize={{
                  base: "clamp(1rem, 4.8vw, 1.15rem)",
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
              <Text fontSize="xl" fontWeight="semibold" color="#1F2A37" mt={4}>
                Build real problem-solving skills.
              </Text>
              <Text fontSize="lg" color="gray.700" mt={3} maxW="xl">
                Live, small-group classes where students design and build real projects.
              </Text>
              <Stack direction={{ base: "column", sm: "row" }} gap={4} mt={6} align={{ base: "stretch", sm: "flex-start" }}>
                <PrimaryCtaButton asChild size="lg" w={{ base: "full", sm: "auto" }}>
                  <NextLink href={heroFreeSession?.detailPath ?? "/free-sessions"}>
                    {heroFreeSession?.slug === "robotics" ? "Free Robotics Class" : "Join Free Session"}
                  </NextLink>
                </PrimaryCtaButton>
                <AccentCtaButton asChild size="lg" w={{ base: "full", sm: "auto" }}>
                  <NextLink href={heroPaidCourse?.enrollHref ?? "/request-info"}>Enroll Now</NextLink>
                </AccentCtaButton>
              </Stack>
              <Stack direction={{ base: "column", sm: "row" }} gap={{ base: 2, sm: 6 }} mt={8} color="gray.600" align={{ base: "flex-start", sm: "center" }}>
                <Text fontSize="sm">Small groups</Text>
                <Box w="1px" h="12px" bg="blackAlpha.300" display={{ base: "none", sm: "block" }} />
                <Text fontSize="sm">Live instruction</Text>
                <Box w="1px" h="12px" bg="blackAlpha.300" display={{ base: "none", sm: "block" }} />
                <Text fontSize="sm">Project-based</Text>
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
                      <Text fontSize="sm" color="gray.600">Concept-first coding classes with real instructor feedback</Text>
                    </Stack>
                  </HStack>
                  <Box h="1px" bg="blackAlpha.200" my={4} />
                  <SimpleGrid columns={{ base: 1, sm: 2 }} gap={3}>
                    <Box>
                      <Text fontSize="xs" color="gray.500">Format</Text>
                      <Text fontWeight="bold">Live online</Text>
                    </Box>
                    <Box>
                      <Text fontSize="xs" color="gray.500">Class Size</Text>
                      <Text fontWeight="bold">6-10 students</Text>
                    </Box>
                    <Box>
                      <Text fontSize="xs" color="gray.500">Teaching Style</Text>
                      <Text fontWeight="bold">Concept-first</Text>
                    </Box>
                    <Box>
                      <Text fontSize="xs" color="gray.500">Outcome</Text>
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
        bg={SECTION_ALT_BG}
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
            <SimpleGrid
              columns={{ base: 1, md: 3 }}
              rowGap={{ base: 5, md: 5 }}
              columnGap={{ base: 5, md: 5 }}
              mt={6}
            >
            {featuredFreeSessions.map((item) => (
              <FreeClassCard key={item.slug} {...item} />
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <Box
        py={SECTION_PAD}
        bg="white"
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
          <SimpleGrid
            columns={{ base: 1, md: 3 }}
            rowGap={{ base: 5, md: 5 }}
            columnGap={{ base: 5, md: 5 }}
            mt={8}
          >
            {paidCourses.map((item) => (
              <PaidCourseCard key={item.slug} {...item} />
            ))}
          </SimpleGrid>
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
                <Text className="project-quote">"{activeProjectData.quote}"</Text>
                <Text fontWeight="bold" mt={6}>
                  {activeProjectData.title}
                </Text>
                <Text fontSize="sm" color="gray.500">
                  {activeProjectData.tag} project
                </Text>
              </Box>
            </Grid>
          </Box>
        </Container>
      </Box>

      <Box
        py={SECTION_PAD}
        bg="white"
        id="blog"
        className="section-block"
      >
        <Container maxW="7xl" px={CONTAINER_PX} className="section-content">
          <SectionHeader
            title={
              <>
                What's{" "}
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
        py={SECTION_PAD}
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

          <Grid templateColumns={{ base: "1fr", md: "0.9fr 1.1fr" }} gap={{ base: 6, md: 8 }} mt={8}>
            <Box className="faq-intro-card">
              <Text className="faq-kicker">For Parents</Text>
              <Heading size="lg" className="section-title" mt={2}>
                Everything you should know before enrolling
              </Heading>
              <Text color="gray.600" mt={4}>
                We want it to be easy for families to understand how Enkode works,
                who classes are for, and what students need before they join.
              </Text>
              <Stack gap={3} mt={6}>
                <Box className="faq-pill">Live and online</Box>
                <Box className="faq-pill">Beginner-friendly</Box>
                <Box className="faq-pill">Small-group support</Box>
              </Stack>
            </Box>

            <Box className="faq-list">
              {parentFaqs.map((item, index) => (
                <details key={item.question} className="faq-item" open={index === 0}>
                  <summary className="faq-question">
                    <span>{item.question}</span>
                    <span className="faq-indicator" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="faq-answer">{item.answer}</p>
                </details>
              ))}
            </Box>
          </Grid>
        </Container>
      </Box>

      <Box
        py={SECTION_PAD}
        bg={SECTION_ALT_BG}
        position="relative"
        overflow="hidden"
        className="section-block section-grid-bg"
      >
        <Container maxW="7xl" px={CONTAINER_PX} position="relative" zIndex={1} className="section-content">
          <Box
            bg="white"
            color="#1F2A37"
            borderRadius="3xl"
            p={{ base: 8, md: 12 }}
            border="1px solid"
            borderColor="blackAlpha.200"
            boxShadow="xl"
            textAlign="center"
          >
            <Stack gap={5} align="center">
              <Heading size="2xl" className="section-title">
                Start Your Coding Journey
              </Heading>
              <Text color="gray.600" maxW="2xl">
                Join a cohort that builds real projects, reinforces problem-solving,
                and keeps students moving forward with live support.
              </Text>
              <Stack direction={{ base: "column", sm: "row" }} gap={4} align="center" w="full" maxW={{ base: "100%", sm: "none" }}>
                <PrimaryCtaButton asChild size="lg" w={{ base: "full", sm: "auto" }}>
                  <NextLink href={heroFreeSession?.detailPath ?? "/free-sessions"}>Join Free Class</NextLink>
                </PrimaryCtaButton>
                <SecondaryCtaButton asChild size="lg" w={{ base: "full", sm: "auto" }}>
                  <NextLink href={heroPaidCourse?.enrollHref ?? "/request-info"}>Enroll in Cohort</NextLink>
                </SecondaryCtaButton>
              </Stack>
            </Stack>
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
            linear-gradient(to right, rgba(15, 23, 42, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15, 23, 42, 0.08) 1px, transparent 1px);
          background-size: 90px 90px;
          opacity: 0.35;
          pointer-events: none;
        }

        .section-hero::after {
          content: "";
          position: absolute;
          inset: -12% -6% -12% -6%;
          background-image:
            repeating-linear-gradient(90deg, rgba(15, 23, 42, 0.18) 0 2px, transparent 2px 36px, rgba(15, 23, 42, 0.12) 36px 38px, transparent 38px 90px),
            repeating-linear-gradient(0deg, rgba(15, 23, 42, 0.18) 0 2px, transparent 2px 32px, rgba(15, 23, 42, 0.12) 32px 34px, transparent 34px 84px),
            radial-gradient(circle at 12% 22%, rgba(15, 23, 42, 0.3) 0 2px, transparent 2px),
            radial-gradient(circle at 38% 62%, rgba(15, 23, 42, 0.25) 0 2px, transparent 2px),
            radial-gradient(circle at 74% 28%, rgba(15, 23, 42, 0.25) 0 2px, transparent 2px),
            radial-gradient(circle at 86% 70%, rgba(15, 23, 42, 0.25) 0 2px, transparent 2px);
          opacity: 0.6;
          pointer-events: none;
          z-index: 0;
          mask-image: radial-gradient(circle at 35% 20%, black 0%, black 65%, transparent 90%);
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
          border-color: rgba(30, 79, 163, 0.4);
          color: ${BRAND_ACCENT};
          font-weight: 600;
          align-self: flex-start;
        }

        .section-cta:hover {
          background: rgba(30, 79, 163, 0.08);
        }

        .section-content {
          position: relative;
          z-index: 1;
          padding-bottom: 12px;
        }

        @media (min-width: 768px) {
          .section-content {
            padding-bottom: 16px;
          }
        }

        .typing-text {
          display: inline-block;
          white-space: nowrap;
          overflow: hidden;
          border-right: 2px solid ${BRAND_TEAL};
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
          background: white;
          border-radius: 16px;
          border: 1px solid rgba(15, 23, 42, 0.1);
          padding: 16px;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
        }

        .compare-card.is-detail {
          border: 2px solid ${BRAND_ACCENT};
          box-shadow: 0 12px 26px rgba(15, 23, 42, 0.12);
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
          border: 1px solid rgba(15, 23, 42, 0.12);
          box-shadow: 0 18px 32px rgba(15, 23, 42, 0.12);
          z-index: -1;
          opacity: 0.9;
        }

        @keyframes heroFloat {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }

        .free-card .paid-card-badge {
          background: #E6F7F0;
          color: ${BRAND_TEAL};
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
          color: #0f172a;
          letter-spacing: -0.01em;
        }

        .section-title-accent {
          font-style: italic;
          font-weight: 600;
          color: ${BRAND_ACCENT};
        }

        .faq-intro-card {
          background: linear-gradient(180deg, #eef4ff 0%, #f8fbff 100%);
          border: 1px solid rgba(30, 79, 163, 0.12);
          border-radius: 24px;
          padding: 28px;
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.06);
          height: 100%;
        }

        .faq-kicker {
          font-size: 0.75rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-weight: 700;
          color: ${BRAND_ACCENT};
        }

        .faq-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: fit-content;
          padding: 10px 14px;
          border-radius: 999px;
          background: white;
          border: 1px solid rgba(15, 23, 42, 0.08);
          color: #0f172a;
          font-size: 0.95rem;
          font-weight: 600;
          box-shadow: 0 8px 16px rgba(15, 23, 42, 0.05);
        }

        .faq-list {
          display: grid;
          gap: 14px;
        }

        .faq-item {
          background: white;
          border: 1px solid rgba(15, 23, 42, 0.1);
          border-radius: 18px;
          box-shadow: 0 10px 20px rgba(15, 23, 42, 0.05);
          overflow: hidden;
        }

        .faq-question {
          list-style: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 20px 22px;
          font-family: "Sora", sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: #0f172a;
        }

        .faq-question::-webkit-details-marker {
          display: none;
        }

        .faq-indicator {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 999px;
          background: rgba(30, 79, 163, 0.08);
          color: ${BRAND_ACCENT};
          font-size: 1.2rem;
          line-height: 1;
          transition: transform 0.2s ease, background 0.2s ease;
        }

        .faq-item[open] .faq-indicator {
          transform: rotate(45deg);
          background: rgba(30, 79, 163, 0.14);
        }

        .faq-answer {
          margin: 0;
          padding: 0 22px 20px;
          color: #475569;
          line-height: 1.8;
          font-size: 0.98rem;
        }

        .projects-nav {
          width: 40px;
          height: 40px;
          border-radius: 999px;
          border-color: rgba(30, 79, 163, 0.4);
          color: ${BRAND_ACCENT};
          padding: 0;
        }

        .projects-nav:hover {
          background: rgba(30, 79, 163, 0.08);
        }

        .project-feature {
          background: white;
          border-radius: 22px;
          border: 1px solid rgba(15, 23, 42, 0.12);
          box-shadow: 0 18px 36px rgba(15, 23, 42, 0.08);
          overflow: hidden;
        }

        .project-feature-image {
          min-height: 240px;
          background:
            linear-gradient(135deg, rgba(22, 58, 111, 0.12), transparent 60%),
            radial-gradient(circle at 25% 20%, color-mix(in srgb, var(--accent) 40%, transparent), transparent 55%),
            repeating-linear-gradient(120deg, rgba(15, 23, 42, 0.04) 0, rgba(15, 23, 42, 0.04) 2px, transparent 2px, transparent 12px);
          background-size: cover;
        }

        .project-feature-body {
          padding: 36px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .project-quote {
          font-size: clamp(1.2rem, 2.2vw, 2rem);
          line-height: 1.5;
          font-style: italic;
          color: #1F2A37;
        }

        .paid-card {
          background: white;
          border-radius: 14px;
          border: 1px solid rgba(15, 23, 42, 0.1);
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .paid-card-media {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .paid-card-media :global(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .paid-card-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: #E8F5E9;
          color: #1B5E20;
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-weight: 700;
          padding: 6px 10px;
          border-radius: 6px;
        }

        .paid-card-badge.is-limited {
          background: #FFF3E0;
          color: #B45309;
        }

        .paid-card-panel {
          padding: 18px 20px 22px;
          background: white;
        }

        .paid-card-track {
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 700;
          color: #B45309;
        }

        .paid-card-actions {
          margin-top: 14px;
        }

        @media (max-width: 768px) {
          .typing-text {
            max-width: 100%;
          }

          .project-feature-body {
            padding: 28px 24px;
          }

          .hero-float {
            animation-duration: 8.5s;
          }
        }

        @media (min-width: 768px) {
          .paid-card-media {
            height: 220px;
          }
        }

        @media (hover: hover) and (pointer: fine) {
          .paid-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 18px 32px rgba(15, 23, 42, 0.16);
          }

          .paid-card-panel {
            transform: translateY(18px);
            transition: transform 0.25s ease;
          }

          .paid-card:hover .paid-card-panel,
          .paid-card:focus-within .paid-card-panel {
            transform: translateY(0);
          }

          .paid-card-actions {
            margin-top: 0;
            max-height: 0;
            opacity: 0;
            overflow: hidden;
            transition: max-height 0.25s ease, opacity 0.25s ease, margin-top 0.25s ease;
          }

          .paid-card:hover .paid-card-actions,
          .paid-card:focus-within .paid-card-actions {
            margin-top: 14px;
            max-height: 120px;
            opacity: 1;
          }
        }

        @keyframes typing-loop {
          0% { width: 0; }
          40% { width: 34ch; }
          80% { width: 34ch; }
          100% { width: 0; }
        }
      `}</style>
    </Box>
  );
}









