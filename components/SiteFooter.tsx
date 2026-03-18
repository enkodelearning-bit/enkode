import { Box, Button, Container, Grid, HStack, Input, Link, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import { FaInstagram } from "react-icons/fa";
import { BRAND_DARK } from "../lib/brand";
import { CONTAINER_PX, SECTION_PAD, SURFACE_RADIUS } from "../lib/design-system";

export default function SiteFooter() {
  return (
    <>
      <Box bg={BRAND_DARK} py={SECTION_PAD} mt={10} id="contact" position="relative">
        <Container maxW="7xl" px={CONTAINER_PX}>
          <Grid
            templateColumns={{ base: "1fr", md: "1.2fr 1fr 1fr 1.4fr" }}
            gap={{ base: 8, md: 10 }}
          >
            <Box>
              <Box
                w={28}
                h={28}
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
                <Link as={NextLink} href="/courses">Courses</Link>
                <Link as={NextLink} href="/#free-classes">Free Sessions</Link>
                <Link as={NextLink} href="/courses#paid-courses">Paid Cohorts</Link>
                <Link as={NextLink} href="/#projects">Student Projects</Link>
              </Stack>
            </Box>

            <Box>
              <Text className="footer-title">Programs</Text>
              <Stack gap={2} mt={4} className="footer-links">
                <Link as={NextLink} href="/#free-classes">Upcoming Free Session</Link>
                <Link as={NextLink} href="/request-info">Enroll Now</Link>
                <Link as={NextLink} href="/request-info">Request Info</Link>
                <Link as={NextLink} href="/blogs">Blog</Link>
              </Stack>
            </Box>

            <Box className="footer-signup">
              <Text className="footer-title">Stay Updated</Text>
              <Text fontSize="sm" color="whiteAlpha.800" mt={3}>
                Join our newsletter and let the latest news
                sail straight to your inbox.
              </Text>
              <Stack gap={3} mt={4}>
                <Input
                  placeholder="Email Address*"
                  bg="white"
                  color="#1F2A37"
                  border="none"
                  borderRadius="md"
                  _placeholder={{ color: "gray.400" }}
                />
                <Button
                  variant="outline"
                  borderColor="whiteAlpha.400"
                  color="white"
                  _hover={{ bg: "whiteAlpha.200" }}
                  w="full"
                >
                  Sign Up
                </Button>
              </Stack>
              <Text fontSize="xs" color="whiteAlpha.700" mt={3}>
                By signing up for our newsletter you agree to our{" "}
                <Link as={NextLink} href="#" textDecoration="underline">
                  terms and conditions
                </Link>
                .
              </Text>
            </Box>
          </Grid>

          <Box h="1px" bg="whiteAlpha.200" my={8} />
          <HStack gap={4} justify="space-between" flexWrap="wrap">
            <Text fontSize="xs" color="whiteAlpha.700">
              (c) Enkode, 2026. All Rights Reserved.
            </Text>
            <Link as={NextLink} href="#" fontSize="xs" color="whiteAlpha.700">
              Terms & Conditions
            </Link>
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
          background: rgba(255, 255, 255, 0.08);
          border-radius: ${SURFACE_RADIUS};
          padding: 24px;
        }
      `}</style>
    </>
  );
}
