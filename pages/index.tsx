import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Button,
  Stack,
  Badge,
  HStack,
  Link,
  Grid,
  GridItem,
  Menu,
} from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  BRAND_DARK,
  SECTION_ALT_BG,
  BRAND_ACCENT,
  BRAND_TEAL,
  BRAND_AMBER,
  BRAND_AMBER_HOVER,
} from "../lib/brand";
import {
  FaChevronDown,
  FaBars,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";
import SiteFooter from "../components/SiteFooter";

const SECTION_PAD = { base: 12, md: 18 };
const HERO_HEADLINE = "Learn to Think Like a Programmer";
const HERO_TYPING_SPEED_MS = 70;
const HERO_TYPING_PAUSE_MS = 2200;

const freeClasses = [
  {
    title: "Intro to Python",
    level: "Beginner",
    image: "/class-python.svg",
    href: "/courses/free/python",
    enrollHref: "/request-info",
  },
  {
    title: "Animation - Blender",
    level: "Beginner",
    image: "/class-blender.svg",
    href: "/courses/free/blender",
    enrollHref: "/request-info",
  },
  {
    title: "Database - MySQL",
    level: "Beginner",
    image: "/class-mysql.svg",
    href: "/courses/free/mysql",
    enrollHref: "/request-info",
  },
];

const paidCourses = [
  {
    title: "Python + Problem Solving Cohort",
    level: "Beginner -> Intermediate",
    track: "Ages 10-14",
    blurb: "Build logic, Python fundamentals, and your first real apps.",
    image: "/paid-1.svg",
  },
  {
    title: "Robotics Foundations Cohort",
    level: "Beginner",
    track: "Ages 9-12",
    blurb: "Hands-on robotics with sensors, motion, and core engineering logic.",
    image: "/paid-2.svg",
  },
  {
    title: "Database Builders Cohort",
    level: "Beginner -> Intermediate",
    track: "Ages 12-16",
    blurb: "Design data models and ship real apps with structured data.",
    image: "/paid-3.svg",
  },
];

const blogPosts = [
  {
    title: "2026 Summer Calendar is Here",
    readTime: "6 min read",
    image: "/blog-1.jpg",
  },
  {
    title: "Staff Leadership Update",
    readTime: "4 min read",
    image: "/blog-2.jpg",
  },
  {
    title: "Last Chance to Save on Summer 2026",
    readTime: "4 min read",
    image: "/blog-3.jpg",
  },
];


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

const TopBar = () => (
  <Box bg={BRAND_DARK} borderBottom="1px solid" borderColor="blackAlpha.200">
    <Container maxW="7xl" py={4} px={{ base: 5, md: 8 }}>
      <HStack gap={6} align="center">
        <Link as={NextLink} href="/" _hover={{ textDecoration: "none" }} flex="1">
          <HStack gap={3}>
            <Box
              w={12}
              h={12}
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
            <Text fontWeight="bold" letterSpacing="wide" color="white">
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
              <Menu.Content bg="white" borderColor="blackAlpha.200" boxShadow="md" p={1} color="#1F2A37">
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
              <Menu.Content bg="white" borderColor="blackAlpha.200" boxShadow="md" p={1} color="#1F2A37">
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
              <Menu.Content bg="white" borderColor="blackAlpha.200" boxShadow="md" p={1} color="#1F2A37">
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
            <Button
              asChild
              size="sm"
              bg="white"
              color="#1F2A37"
              _hover={{ transform: "translateY(-1px)", bg: "#F2F5F9" }}
            >
              <NextLink href="/request-info">Enroll Now</NextLink>
            </Button>
            <Button
              asChild
              size="sm"
              variant="outline"
              borderColor="white"
              color="white"
              _hover={{ bg: "whiteAlpha.200" }}
            >
              <NextLink href="/request-info">Request Info</NextLink>
            </Button>
          </HStack>
          <Box display={{ base: "block", md: "none" }}>
            <Menu.Root>
              <Menu.Trigger asChild>
                <Button variant="ghost" color="white" _hover={{ bg: "whiteAlpha.200" }}>
                  <Box as={FaBars} />
                </Button>
              </Menu.Trigger>
              <Menu.Positioner>
                <Menu.Content bg="white" borderColor="blackAlpha.200" boxShadow="md" p={1} color="#1F2A37">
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
                    <Link as={NextLink} href="/courses/free/robotics" color="#1F2A37" _hover={{ bg: "gray.100" }}>
                      Join Free Class
                    </Link>
                  </Menu.Item>
                  <Menu.Item value="enroll-cohort" asChild>
                    <Link as={NextLink} href="/request-info" color="#1F2A37" _hover={{ bg: "gray.100" }}>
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

const FreeClassCard = ({
  title,
  level,
  image,
  href,
  enrollHref,
}: {
  title: string;
  level: string;
  image: string;
  href: string;
  enrollHref: string;
}) => (
  <Box className="paid-card free-card">
    <Box className="paid-card-media">
      <Image src={image} alt={title} width={800} height={500} />
      <Box className="paid-card-badge is-free">Free Session</Box>
    </Box>
    <Box className="paid-card-panel">
      <Heading size="md" mt={1} fontFamily="'Sora', sans-serif">
        {title}
      </Heading>
      <Text fontSize="sm" color="gray.600" mt={2}>
        Level: {level}
      </Text>
      <HStack gap={3} className="paid-card-actions" flexWrap="wrap">
        <Button
          asChild
          size="sm"
          variant="outline"
          borderColor={BRAND_ACCENT}
          color={BRAND_ACCENT}
          _hover={{ bg: "blue.50" }}
          flex="1 1 140px"
        >
          <NextLink href={href}>Learn More</NextLink>
        </Button>
        <Button
          asChild
          size="sm"
          bg={BRAND_AMBER}
          color="black"
          _hover={{ bg: BRAND_AMBER_HOVER }}
          flex="1 1 140px"
        >
          <NextLink href={enrollHref}>Enroll Now</NextLink>
        </Button>
      </HStack>
    </Box>
  </Box>
);

const PaidCourseCard = ({
  title,
  level,
  track,
  blurb,
  image,
}: {
  title: string;
  level: string;
  track: string;
  blurb: string;
  image: string;
}) => (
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
      <HStack gap={3} className="paid-card-actions" flexWrap="wrap">
        <Button
          size="sm"
          variant="outline"
          borderColor={BRAND_ACCENT}
          color={BRAND_ACCENT}
          _hover={{ bg: "blue.50" }}
          flex="1 1 140px"
        >
          Learn More
        </Button>
        <Button
          asChild
          size="sm"
          bg={BRAND_AMBER}
          color="black"
          _hover={{ bg: BRAND_AMBER_HOVER }}
          flex="1 1 140px"
        >
          <NextLink href="/request-info">Enroll Now</NextLink>
        </Button>
      </HStack>
    </Box>
  </Box>
);

const SectionHeader = ({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
}: {
  title: ReactNode;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) => (
  <HStack className="section-header" gap={4}>
    <Box>
      <Heading size="lg" className="section-title">
        {title}
      </Heading>
      {subtitle ? (
        <Text color="gray.600" mt={2} maxW="2xl">
          {subtitle}
        </Text>
      ) : null}
    </Box>
    {ctaLabel ? (
      <Button
        asChild={!!ctaHref}
        variant="outline"
        className="section-cta"
      >
        {ctaHref ? <NextLink href={ctaHref}>{ctaLabel}</NextLink> : ctaLabel}
      </Button>
    ) : null}
  </HStack>
);

export default function Home() {
  const [activeProject, setActiveProject] = useState(0);
  const [typedHeadline, setTypedHeadline] = useState("");
  const [showTypingCursor, setShowTypingCursor] = useState(true);
  const activeProjectData = studentProjects[activeProject];

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (typedHeadline.length < HERO_HEADLINE.length) {
        setShowTypingCursor(true);
        setTypedHeadline(HERO_HEADLINE.slice(0, typedHeadline.length + 1));
        return;
      }

      setShowTypingCursor(false);
      setTypedHeadline("");
    }, typedHeadline.length < HERO_HEADLINE.length ? HERO_TYPING_SPEED_MS : HERO_TYPING_PAUSE_MS);

    return () => clearTimeout(timeout);
  }, [typedHeadline]);

  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <TopBar />

      <Box
        py={SECTION_PAD}
        bg={SECTION_ALT_BG}
        minH="100vh"
        display="flex"
        alignItems="center"
        position="relative"
        overflow="hidden"
        className="section-block section-hero section-grid-bg"
      >
        <Container maxW="7xl" px={{ base: 5, md: 8 }} position="relative" zIndex={1} w="full">
          <Grid templateColumns={{ base: "1fr", md: "1.1fr 0.9fr" }} gap={{ base: 10, md: 14 }} alignItems="center">
            <GridItem>
              <Badge bg={BRAND_TEAL} color="white" px={3} py={1} borderRadius="full">
                Live Classes
              </Badge>
              <Heading
                size="2xl"
                mt={4}
                lineHeight="1.1"
                fontFamily="'Sora', sans-serif"
              >
                <Box as="span" className="typing-text">
                  {typedHeadline}
                  {showTypingCursor ? (
                    <Box as="span" className="typing-cursor">
                      |
                    </Box>
                  ) : null}
                </Box>
              </Heading>
              <Text fontSize="xl" fontWeight="semibold" color="#1F2A37" mt={4}>
                Build real problem-solving skills.
              </Text>
              <Text fontSize="lg" color="gray.700" mt={3} maxW="xl">
                Live, small-group classes where students design and build real projects.
              </Text>
              <Stack direction={{ base: "column", sm: "row" }} gap={4} mt={6}>
                <Button
                  asChild
                  size="lg"
                  bg={BRAND_AMBER}
                  color="black"
                  _hover={{ bg: BRAND_AMBER_HOVER }}
                >
                  <NextLink href="/courses/free/robotics">Free Robotics Class</NextLink>
                </Button>
                <Button asChild size="lg" bg={BRAND_TEAL} color="white">
                  <NextLink href="/request-info">Enroll Now</NextLink>
                </Button>
              </Stack>
              <HStack gap={6} mt={8} color="gray.600">
                <Text fontSize="sm">Small groups</Text>
                <Box w="1px" h="12px" bg="blackAlpha.300" />
                <Text fontSize="sm">Live instruction</Text>
                <Box w="1px" h="12px" bg="blackAlpha.300" />
                <Text fontSize="sm">Project-based</Text>
              </HStack>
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
                      <Text fontSize="sm" color="gray.600">Live tech classes for ages 10-18</Text>
                    </Stack>
                  </HStack>
                  <Box h="1px" bg="blackAlpha.200" my={4} />
                  <SimpleGrid columns={2} gap={3}>
                    <Box>
                      <Text fontSize="xs" color="gray.500">Class Size</Text>
                      <Text fontWeight="bold">6-10 students</Text>
                    </Box>
                    <Box>
                      <Text fontSize="xs" color="gray.500">Session</Text>
                      <Text fontWeight="bold">60-90 min</Text>
                    </Box>
                    <Box>
                      <Text fontSize="xs" color="gray.500">Projects</Text>
                      <Text fontWeight="bold">Real-world builds</Text>
                    </Box>
                    <Box>
                      <Text fontSize="xs" color="gray.500">Mentorship</Text>
                      <Text fontWeight="bold">Live feedback</Text>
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
        <Container maxW="7xl" px={{ base: 5, md: 8 }} className="section-content">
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
            {freeClasses.map((item) => (
              <FreeClassCard key={item.title} {...item} />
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
        <Container maxW="7xl" px={{ base: 5, md: 8 }} className="section-content">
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
              <PaidCourseCard key={item.title} {...item} />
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
        <Container maxW="7xl" px={{ base: 5, md: 8 }} className="section-content">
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
        <Container maxW="7xl" px={{ base: 5, md: 8 }} className="section-content">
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
              <Box key={post.title} className="blog-card">
                <Box className="blog-image">
                  <Image src={post.image} alt={post.title} width={800} height={520} />
                </Box>
                <Box p={5}>
                  <Text fontSize="xs" color="gray.500">
                    {post.readTime}
                  </Text>
                  <Heading size="sm" fontFamily="'Sora', sans-serif" mt={2}>
                    {post.title}
                  </Heading>
                </Box>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <Box
        py={SECTION_PAD}
        bg={SECTION_ALT_BG}
        position="relative"
        overflow="hidden"
        className="section-block section-grid-bg"
      >
        <Container maxW="7xl" px={{ base: 5, md: 8 }} position="relative" zIndex={1} className="section-content">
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
              <HStack gap={4} flexWrap="wrap" justify="center">
                <Button
                  asChild
                  size="lg"
                  bg={BRAND_AMBER}
                  color="black"
                  _hover={{ bg: BRAND_AMBER_HOVER }}
                >
                  <NextLink href="/courses/free/robotics">Join Free Class</NextLink>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  color={BRAND_ACCENT}
                  borderColor={BRAND_ACCENT}
                  _hover={{ bg: "blue.50" }}
                >
                  <NextLink href="/request-info">Enroll in Cohort</NextLink>
                </Button>
              </HStack>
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
          max-width: 100%;
          overflow-wrap: anywhere;
        }

        .typing-cursor {
          color: ${BRAND_TEAL};
          margin-left: 2px;
          font-weight: 400;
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

        .blog-card {
          background: white;
          border-radius: 14px;
          border: 1px solid rgba(15, 23, 42, 0.1);
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .blog-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 32px rgba(15, 23, 42, 0.14);
        }

        .blog-image {
          height: 220px;
          overflow: hidden;
          background: #F1F5F9;
        }

        .blog-image :global(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .paid-card {
          background: white;
          border-radius: 14px;
          border: 1px solid rgba(15, 23, 42, 0.1);
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .paid-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 32px rgba(15, 23, 42, 0.16);
        }

        .paid-card-media {
          position: relative;
          height: 220px;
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
          transform: translateY(18px);
          transition: transform 0.25s ease;
        }

        .paid-card:hover .paid-card-panel,
        .paid-card:focus-within .paid-card-panel {
          transform: translateY(0);
        }

        .paid-card-track {
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 700;
          color: #B45309;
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

        @media (max-width: 768px) {
          .project-feature-body {
            padding: 28px 24px;
          }
        }
      `}</style>
    </Box>
  );
}









