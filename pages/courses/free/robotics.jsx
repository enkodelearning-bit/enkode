import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  Stack,
  SimpleGrid,
  HStack,
} from "@chakra-ui/react";
import SiteHeader from "../../../components/SiteHeader";
import {
  BRAND_TEAL,
  BRAND_ACCENT,
  BRAND_AMBER,
  BRAND_AMBER_HOVER,
  SECTION_ALT_BG,
} from "../../../lib/brand";

export default function RoboticsDiscovery() {
  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SiteHeader />

      <Box py={{ base: 12, md: 18 }} bg={SECTION_ALT_BG} className="section-grid-bg">
        <Container maxW="7xl" px={{ base: 5, md: 8 }} className="section-content">
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 10, md: 14 }} alignItems="center">
            <Stack gap={5}>
              <Heading size="2xl" className="section-title">
                Free Robotics Discovery Class (Ages 10-13)
              </Heading>

              <Text fontSize="lg" color="gray.700">
                A beginner-friendly discovery class for kids aged 10-13. Students get
                hands-on experience building simple robots, learning basic logic, and
                experimenting with sensors to spark curiosity and confidence.
              </Text>

              <Stack gap={3} color="gray.700">
                <HStack gap={3} align="start">
                  <Box className="check-pill" aria-hidden="true" />
                  <Text>Live instructor-led session with real-time guidance</Text>
                </HStack>
                <HStack gap={3} align="start">
                  <Box className="check-pill" aria-hidden="true" />
                  <Text>Small groups so every child participates</Text>
                </HStack>
                <HStack gap={3} align="start">
                  <Box className="check-pill" aria-hidden="true" />
                  <Text>Beginner-friendly with no prior experience required</Text>
                </HStack>
                <HStack gap={3} align="start">
                  <Box className="check-pill" aria-hidden="true" />
                  <Text>Hands-on projects on Tinkercad to take home and share</Text>
                </HStack>
              </Stack>
            </Stack>

            <Box className="compare-card is-detail">
              <Stack gap={4}>
                <Text fontWeight="bold" color="#0f172a">
                  Session Details
                </Text>
                <Box>
                  <Text fontSize="xs" color="gray.500">Class dates</Text>
                  <Text fontWeight="semibold">February 7 and 14, 2026</Text>
                </Box>
                <Box>
                  <Text fontSize="xs" color="gray.500">Format</Text>
                  <Text fontWeight="semibold">Live, small-group instruction</Text>
                </Box>
                <Box>
                  <Text fontSize="xs" color="gray.500">Age group</Text>
                  <Text fontWeight="semibold">10-13</Text>
                </Box>
                <Button
                  asChild
                  bg={BRAND_AMBER}
                  color="black"
                  _hover={{ bg: BRAND_AMBER_HOVER }}
                >
                  <a href="https://forms.gle/bLbPfjxaY8HL7WeTA">Register Now</a>
                </Button>
              </Stack>
            </Box>
          </SimpleGrid>
        </Container>
      </Box>

      <style jsx global>{`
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

        .section-content {
          position: relative;
          z-index: 1;
        }

        .section-title {
          font-family: "Sora", sans-serif;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.01em;
        }

        .compare-card {
          background: white;
          border-radius: 16px;
          border: 1px solid rgba(15, 23, 42, 0.1);
          padding: 20px;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
        }

        .compare-card.is-detail {
          border: 2px solid ${BRAND_ACCENT};
          box-shadow: 0 12px 26px rgba(15, 23, 42, 0.12);
        }

        .check-pill {
          width: 28px;
          height: 28px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(11, 110, 122, 0.12);
          font-weight: 700;
          font-size: 0.9rem;
          margin-top: 2px;
          flex-shrink: 0;
          position: relative;
        }

        .check-pill::before {
          content: "";
          width: 8px;
          height: 14px;
          border-right: 2px solid ${BRAND_TEAL};
          border-bottom: 2px solid ${BRAND_TEAL};
          transform: rotate(45deg);
          display: block;
        }
      `}</style>
    </Box>
  );
}

