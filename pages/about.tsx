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
import NextLink from "next/link";
import { FaCheckCircle } from "react-icons/fa";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { BRAND_ACCENT, BRAND_TEAL, SECTION_ALT_BG } from "../lib/brand";

export default function AboutPage() {
  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SiteHeader />

      <Box py={{ base: 12, md: 18 }} bg={SECTION_ALT_BG}>
        <Container maxW="6xl" px={{ base: 5, md: 8 }}>
          <Stack gap={4} maxW="3xl">
            <Badge bg={BRAND_TEAL} color="white" alignSelf="flex-start" px={3} py={1} borderRadius="full">
              Online Programs
            </Badge>
            <Heading size="2xl" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
              About Enkode
            </Heading>
            <Text color="gray.600" fontSize="lg">
              Enkode is a concept-first coding program that helps students reason clearly,
              build with purpose, and ship real projects. We are fully online right now,
              with live, small-group classes led by instructors.
            </Text>
          </Stack>
        </Container>
      </Box>

      <Box py={{ base: 12, md: 18 }} bg="white" id="mission">
        <Container maxW="6xl" px={{ base: 5, md: 8 }}>
          <Stack gap={4} maxW="3xl">
            <Heading size="lg" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
              Our Mission
            </Heading>
            <Text color="gray.600">
              Help students develop real problem-solving ability through structured projects,
              clear instruction, and consistent feedback.
            </Text>
          </Stack>

          <SimpleGrid columns={{ base: 1, md: 3 }} gap={6} mt={8}>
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
              <Box
                key={item.title}
                border="1px solid"
                borderColor="blackAlpha.200"
                borderRadius="2xl"
                p={6}
                bg="white"
                boxShadow="lg"
              >
                <Heading size="md" fontFamily="'Sora', sans-serif" fontWeight={700} color="#0f172a" mb={2}>
                  {item.title}
                </Heading>
                <Text color="gray.600">{item.body}</Text>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <Box py={{ base: 12, md: 18 }} bg={SECTION_ALT_BG} id="approach">
        <Container maxW="6xl" px={{ base: 5, md: 8 }}>
          <Stack gap={4} maxW="3xl">
            <Heading size="lg" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
              How We Teach
            </Heading>
            <Text color="gray.600">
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
                <Text color="gray.600">{item}</Text>
              </HStack>
            ))}
          </Stack>

          <HStack gap={4} mt={10} flexWrap="wrap">
            <Button
              asChild
              size="lg"
              bg={BRAND_TEAL}
              color="white"
              _hover={{ bg: "#085965" }}
            >
              <NextLink href="/request-info">Request Info</NextLink>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              borderColor={BRAND_ACCENT}
              color={BRAND_ACCENT}
              _hover={{ bg: "blue.50" }}
            >
              <NextLink href="/courses">All Courses</NextLink>
            </Button>
          </HStack>
        </Container>
      </Box>

      <SiteFooter />
    </Box>
  );
}
