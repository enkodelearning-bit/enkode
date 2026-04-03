import { Box, Container, Grid, HStack, Link, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import { FaInstagram } from "react-icons/fa";
import { BRAND_DARK, BRAND_SURFACE, BRAND_TEXT } from "../lib/brand";
import { CONTAINER_PX, SECTION_PAD, SURFACE_RADIUS } from "../lib/design-system";

export default function SiteFooter() {
  return (
    <>
      <Box bg={BRAND_DARK} py={SECTION_PAD} mt={10} id="contact" position="relative">
        <Container maxW="7xl" px={CONTAINER_PX}>
          <Grid
            templateColumns={{ base: "1fr", md: "1.2fr 1fr 1fr 1.4fr" }}
            gap={{ base: 7, md: 8 }}
          >
            <Box>
              <Box
                w={{ base: 20, md: 28 }}
                h={{ base: 20, md: 28 }}
                borderRadius="full"
                bg="white"
                display="flex"
                alignItems="center"
                justifyContent="center"
                boxShadow="0 10px 24px rgba(0,0,0,0.2)"
                overflow="hidden"
              >
                <Image
                  src="/logo.png"
                  alt="Enkode Logo"
                  width={100}
                  height={100}
                  style={{ borderRadius: "999px", objectFit: "cover" }}
                />
              </Box>
              <Link
                href="mailto:hello@enkodelearn.com"
                fontSize="sm"
                color="white"
                display="inline-block"
                mt={3}
                textDecoration="underline"
                textUnderlineOffset="6px"
              >
                Contact Us
              </Link>
              <HStack gap={3} mt={4}>
                <Link
                  href="https://instagram.com/enkodelearn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enkode on Instagram"
                  className="social-pill"
                >
                  <Box as={FaInstagram} boxSize={4} />
                </Link>
              </HStack>
            </Box>

            <Box>
              <Text className="footer-title">Quicklinks</Text>
              <Stack gap={2} mt={4} className="footer-links">
                <Link as={NextLink} href="/">Home</Link>
                <Link as={NextLink} href="/summer-schedule-2026">Summer Schedule 2026</Link>
                <Link as={NextLink} href="/free-sessions">Free Sessions</Link>
                <Link as={NextLink} href="/courses">Courses</Link>
                <Link as={NextLink} href="/blogs">Blog</Link>
              </Stack>
            </Box>

            <Box>
              <Text className="footer-title">Company</Text>
              <Stack gap={2} mt={4} className="footer-links">
                <Link as={NextLink} href="/about">About Enkode</Link>
                <Link as={NextLink} href="/about#approach">Our Approach</Link>
                <Link as={NextLink} href="/contact">Contact</Link>
                <Link as={NextLink} href="/request-info">Request Info</Link>
              </Stack>
            </Box>

            <Box className="footer-signup">
              <Text className="footer-title">Start Here</Text>
              <Text fontSize="sm" color="whiteAlpha.840" mt={3}>
                Enkode is fully online right now. Browse the schedule, explore courses,
                or send a request and we&apos;ll help you find the right starting point.
              </Text>
              <Stack gap={3} mt={4}>
                <Link as={NextLink} href="/request-info" className="footer-cta footer-cta-primary">
                  Request Info
                </Link>
                <Link as={NextLink} href="/courses" className="footer-cta footer-cta-secondary">
                  View Courses
                </Link>
              </Stack>
            </Box>
          </Grid>

          <Box h="1px" bg="whiteAlpha.200" my={8} />
          <HStack gap={4} justify="space-between" flexWrap="wrap">
            <Text fontSize="xs" color="whiteAlpha.700">
              (c) Enkode, 2026. All Rights Reserved.
            </Text>
            <Text fontSize="xs" color="whiteAlpha.700">
              
            </Text>
          </HStack>
        </Container>
      </Box>

      <style jsx global>{`
        .social-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.35);
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05));
          color: white;
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
          transition: transform 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
        }

        .social-pill:hover {
          transform: translateY(-2px);
          color: white;
          box-shadow: 0 12px 22px rgba(0, 0, 0, 0.3);
        }

        .footer-title {
          font-size: 0.85rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 700;
          color: white;
        }

        .footer-links a {
          color: rgba(255, 255, 255, 0.85);
          font-size: 0.95rem;
        }

        .footer-links a:hover {
          color: white;
        }

        .footer-signup {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: ${SURFACE_RADIUS};
          padding: 22px;
        }

        @media (max-width: 768px) {
          .footer-signup {
            padding: 18px;
          }
        }

        .footer-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 44px;
          border-radius: 12px;
          font-weight: 700;
          transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
        }

        .footer-cta:hover {
          transform: translateY(-1px);
          text-decoration: none;
        }

        .footer-cta-primary {
          background: white;
          color: ${BRAND_TEXT};
        }

        .footer-cta-primary:hover {
          color: ${BRAND_TEXT};
          background: ${BRAND_SURFACE};
        }

        .footer-cta-secondary {
          border: 1px solid rgba(255, 255, 255, 0.35);
          color: white;
          background: rgba(255, 255, 255, 0.04);
        }

        .footer-cta-secondary:hover {
          color: white;
          background: rgba(255, 255, 255, 0.14);
        }
      `}</style>
    </>
  );
}
