import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import SiteHeader from "../../components/SiteHeader";
import {
  BRAND_ACCENT,
  BRAND_AMBER,
  BRAND_AMBER_HOVER,
  BRAND_TEAL,
  SECTION_ALT_BG,
} from "../../lib/brand";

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
  <Box className="course-card">
    <Box className="course-card-media">
      <Image src={image} alt={title} width={900} height={620} />
      <Box className="course-card-badge">Paid Cohort</Box>
    </Box>
    <Box className="course-card-body">
      <Text className="course-card-track">{track}</Text>
      <Heading size="md" className="course-title" mt={2}>
        {title}
      </Heading>
      <Text fontSize="sm" color="gray.600" mt={2}>
        {blurb}
      </Text>
      <Text fontSize="xs" color="gray.500" mt={3}>
        Level: {level}
      </Text>
      <HStack gap={3} mt={4} flexWrap="wrap">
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

export default function CoursesPage() {
  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SiteHeader />

      <Box py={{ base: 10, md: 16 }} bg={SECTION_ALT_BG}>
        <Container maxW="7xl" px={{ base: 5, md: 8 }}>
          <Stack gap={4} textAlign={{ base: "left", md: "center" }}>
            <Badge bg={BRAND_TEAL} color="white" alignSelf={{ base: "start", md: "center" }} px={3} py={1} borderRadius="full">
              All Courses
            </Badge>
            <Heading size="2xl" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
              Explore All Courses
            </Heading>
            <Text color="gray.600" maxW="2xl" mx={{ base: 0, md: "auto" }}>
              Full cohort programs built to help students think, build, and ship real projects.
            </Text>
          </Stack>
        </Container>
      </Box>

      <Box py={{ base: 10, md: 14 }} bg="white" id="paid-courses">
        <Container maxW="7xl" px={{ base: 5, md: 8 }}>
          <SimpleGrid
            columns={{ base: 1, md: 3 }}
            columnGap={{ base: 5, md: 5 }}
            rowGap={{ base: 5, md: 5 }}
          >
            {paidCourses.map((course) => (
              <PaidCourseCard key={course.title} {...course} />
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <style jsx global>{`
        .course-card {
          background: white;
          border-radius: 14px;
          border: 1px solid rgba(15, 23, 42, 0.1);
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .course-card-media {
          position: relative;
          height: 200px;
          overflow: hidden;
          background: #f8fafc;
        }

        .course-card-media :global(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .course-card-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: #e8f5e9;
          color: #1b5e20;
          font-size: 0.7rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
        }


        .course-card-body {
          padding: 18px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .course-card-track {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          font-weight: 700;
          color: ${BRAND_ACCENT};
        }

        .course-title {
          font-family: "Sora", sans-serif;
          font-weight: 700;
          color: #0f172a;
        }
      `}</style>
    </Box>
  );
}
