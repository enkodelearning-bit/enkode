import {
  Box,
  Container,
  Heading,
  HStack,
  Link,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { AccentCtaButton } from "../components/CtaButtons";
import PageIntro from "../components/PageIntro";
import SeoHead from "../components/SeoHead";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import SurfaceCard from "../components/SurfaceCard";
import { CONTAINER_PX, PAGE_SECTION_PAD, SECTION_GRID_GAP } from "../lib/design-system";
import { toAbsoluteUrl } from "../lib/seo";
import { BRAND_ACCENT, BRAND_MUTED, BRAND_PAPER, BRAND_TEXT, SECTION_ALT_BG } from "../lib/brand";

export default function ContactPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Enkode",
    description: "Get in touch with Enkode for online coding classes, schedules, and program recommendations.",
    url: toAbsoluteUrl("/contact"),
    mainEntity: {
      "@type": "EducationalOrganization",
      name: "Enkode",
      email: "hello@enkodelearn.com",
      url: toAbsoluteUrl("/"),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "hello@enkodelearn.com",
        availableLanguage: "English",
      },
    },
  };

  return (
    <Box bg={BRAND_PAPER} minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SeoHead
        title="Contact Enkode | Request Information for Online Coding Classes"
        description="Contact Enkode to ask about schedules, pricing, online coding classes, and the best next step for your student."
        path="/contact"
        structuredData={structuredData}
      />
      <SiteHeader />

      <Box py={PAGE_SECTION_PAD} bg={SECTION_ALT_BG}>
        <Container maxW="6xl" px={CONTAINER_PX}>
          <PageIntro
            badge="Contact"
            title="Let's Talk"
            description="We're online-only right now. Send a request and we'll follow up with details about schedules, pricing, and the right fit for your student."
          />
        </Container>
      </Box>

      <Box py={PAGE_SECTION_PAD} bg={BRAND_PAPER}>
        <Container maxW="6xl" px={CONTAINER_PX}>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={SECTION_GRID_GAP}>
            <SurfaceCard p={6}>
              <HStack gap={3} mb={3}>
                <Box as={FaEnvelope} color={BRAND_ACCENT} />
                <Heading size="md" fontFamily="'Sora', sans-serif" fontWeight={700} color={BRAND_TEXT}>
                  Email Us
                </Heading>
              </HStack>
              <Text color={BRAND_MUTED}>
                Reach our team at{" "}
                <Link href="mailto:hello@enkodelearn.com" textDecoration="underline">
                  hello@enkodelearn.com
                </Link>
                .
              </Text>
            </SurfaceCard>

            <SurfaceCard p={6}>
              <HStack gap={3} mb={3}>
                <Box as={FaPhoneAlt} color={BRAND_ACCENT} />
                <Heading size="md" fontFamily="'Sora', sans-serif" fontWeight={700} color={BRAND_TEXT}>
                  Request Info
                </Heading>
              </HStack>
              <Text color={BRAND_MUTED}>
                Share your student&apos;s goals and we&apos;ll recommend the best next step.
              </Text>
              <AccentCtaButton asChild size="sm" mt={4} w={{ base: "full", sm: "auto" }}>
                <NextLink href="/request-info">Submit Request</NextLink>
              </AccentCtaButton>
            </SurfaceCard>
          </SimpleGrid>
        </Container>
      </Box>

      <SiteFooter />
    </Box>
  );
}
