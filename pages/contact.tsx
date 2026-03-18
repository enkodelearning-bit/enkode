import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Link,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { BRAND_ACCENT, BRAND_TEAL, SECTION_ALT_BG } from "../lib/brand";

export default function ContactPage() {
  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SiteHeader />

      <Box py={{ base: 12, md: 18 }} bg={SECTION_ALT_BG}>
        <Container maxW="6xl" px={{ base: 5, md: 8 }}>
          <Stack gap={4} maxW="3xl">
            <Badge bg={BRAND_TEAL} color="white" alignSelf="flex-start" px={3} py={1} borderRadius="full">
              Contact
            </Badge>
            <Heading size="2xl" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
              Let&apos;s Talk
            </Heading>
            <Text color="gray.600" fontSize="lg">
              We&apos;re online-only right now. Send a request and we&apos;ll follow up with
              details about schedules, pricing, and the right fit for your student.
            </Text>
          </Stack>
        </Container>
      </Box>

      <Box py={{ base: 12, md: 18 }} bg="white">
        <Container maxW="6xl" px={{ base: 5, md: 8 }}>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
            <Box
              border="1px solid"
              borderColor="blackAlpha.200"
              borderRadius="2xl"
              p={6}
              bg="white"
              boxShadow="lg"
            >
              <HStack gap={3} mb={3}>
                <Box as={FaEnvelope} color={BRAND_ACCENT} />
                <Heading size="md" fontFamily="'Sora', sans-serif" fontWeight={700} color="#0f172a">
                  Email Us
                </Heading>
              </HStack>
              <Text color="gray.600">
                Reach our team at{" "}
                <Link href="mailto:hello@enkodelearn.com" textDecoration="underline">
                  hello@enkodelearn.com
                </Link>
                .
              </Text>
            </Box>

            <Box
              border="1px solid"
              borderColor="blackAlpha.200"
              borderRadius="2xl"
              p={6}
              bg="white"
              boxShadow="lg"
            >
              <HStack gap={3} mb={3}>
                <Box as={FaPhoneAlt} color={BRAND_ACCENT} />
                <Heading size="md" fontFamily="'Sora', sans-serif" fontWeight={700} color="#0f172a">
                  Request Info
                </Heading>
              </HStack>
              <Text color="gray.600">
                Share your student&apos;s goals and we&apos;ll recommend the best next step.
              </Text>
              <Button
                asChild
                size="sm"
                bg={BRAND_TEAL}
                color="white"
                _hover={{ bg: "#085965" }}
                mt={4}
              >
                <NextLink href="/request-info">Submit Request</NextLink>
              </Button>
            </Box>
          </SimpleGrid>
        </Container>
      </Box>

      <SiteFooter />
    </Box>
  );
}
