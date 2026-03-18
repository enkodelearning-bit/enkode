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
import SiteHeader from "../components/SiteHeader";
import {
  BRAND_ACCENT,
  BRAND_AMBER,
  BRAND_AMBER_HOVER,
  BRAND_TEAL,
  SECTION_ALT_BG,
} from "../lib/brand";

const freeSessions = [
  {
    title: "Intro to Python",
    level: "Beginner",
    image: "/class-python.svg",
    href: "/courses/free/python",
  },
  {
    title: "Animation - Blender",
    level: "Beginner",
    image: "/class-blender.svg",
    href: "/courses/free/blender",
  },
  {
    title: "Database - MySQL",
    level: "Beginner",
    image: "/class-mysql.svg",
    href: "/courses/free/mysql",
  },
  {
    title: "Robotics Discovery",
    level: "Beginner",
    image: "/class-python.svg",
    href: "/courses/free/robotics",
  },
];

export default function FreeSessionsPage() {
  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SiteHeader />

      <Box py={{ base: 10, md: 16 }} bg={SECTION_ALT_BG}>
        <Container maxW="7xl" px={{ base: 5, md: 8 }}>
          <Stack gap={4} textAlign={{ base: "left", md: "center" }}>
            <Badge bg={BRAND_TEAL} color="white" alignSelf={{ base: "start", md: "center" }} px={3} py={1} borderRadius="full">
              Free Sessions
            </Badge>
            <Heading size="2xl" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
              Explore Free Sessions
            </Heading>
            <Text color="gray.600" maxW="2xl" mx={{ base: 0, md: "auto" }}>
              Short, hands-on classes so students can explore before enrolling.
            </Text>
          </Stack>
        </Container>
      </Box>

      <Box py={{ base: 10, md: 14 }} bg="white" id="free-sessions">
        <Container maxW="7xl" px={{ base: 5, md: 8 }}>
          <SimpleGrid
            columns={{ base: 1, md: 3 }}
            columnGap={{ base: 5, md: 5 }}
            rowGap={{ base: 5, md: 5 }}
          >
            {freeSessions.map((session) => (
              <Box key={session.title} className="course-card">
                <Box className="course-card-media">
                  <Image src={session.image} alt={session.title} width={900} height={620} />
                  <Box className="course-card-badge">Free Session</Box>
                </Box>
                <Box className="course-card-body">
                  <Heading size="md" className="course-title" mt={2}>
                    {session.title}
                  </Heading>
                  <Text fontSize="sm" color="gray.600" mt={2}>
                    Level: {session.level}
                  </Text>
                  <HStack gap={3} mt={4} flexWrap="wrap">
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      borderColor={BRAND_ACCENT}
                      color={BRAND_ACCENT}
                      _hover={{ bg: "blue.50" }}
                      flex="1 1 140px"
                    >
                      <NextLink href={session.href}>Learn More</NextLink>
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
