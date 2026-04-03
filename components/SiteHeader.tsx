import { Box, Button, Container, HStack, Link, Menu, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import type { ReactNode } from "react";
import { FaArrowLeft, FaBars } from "react-icons/fa";
import { BRAND_ACCENT, BRAND_ACCENT_HOVER, BRAND_DARK, BRAND_PAPER, BRAND_TEXT } from "../lib/brand";
import { CONTAINER_PX } from "../lib/design-system";

type SiteHeaderProps = {
  rightSlot?: ReactNode;
  backHref?: string;
  backLabel?: string;
};

const DESKTOP_LINKS = [
  { label: "Free Sessions", href: "/free-sessions" },
  { label: "Courses", href: "/courses" },
  { label: "Summer 2026", href: "/summer-schedule-2026" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

const MOBILE_LINKS = [
  ...DESKTOP_LINKS,
  { label: "Request Info", href: "/request-info" },
] as const;

export default function SiteHeader({ rightSlot, backHref, backLabel = "Back to Home" }: SiteHeaderProps) {
  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="40"
      bg={`${BRAND_DARK}F2`}
      backdropFilter="blur(12px)"
      borderBottom="1px solid rgba(255, 255, 255, 0.08)"
    >
      <Container maxW="7xl" px={CONTAINER_PX} py={{ base: 3, md: 4 }}>
        <HStack
          align="center"
          justify="space-between"
          gap={{ base: 3, md: 5 }}
          bg="linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.04))"
          border="1px solid rgba(255,255,255,0.12)"
          borderRadius={{ base: "18px", md: "22px" }}
          px={{ base: 3.5, md: 4.5 }}
          py={{ base: 2.5, md: 3 }}
          boxShadow="0 12px 32px rgba(8, 12, 20, 0.18)"
        >
          <HStack gap={{ base: 2.5, md: 3.5 }} minW={0} flexShrink={0}>
            <Link as={NextLink} href="/" _hover={{ textDecoration: "none" }}>
              <HStack gap={{ base: 2.5, md: 3 }}>
                <Box
                  w={{ base: 11, md: 12 }}
                  h={{ base: 11, md: 12 }}
                  borderRadius="16px"
                  overflow="hidden"
                  bg={BRAND_PAPER}
                  border="1px solid rgba(29,58,69,0.08)"
                  boxShadow="0 8px 18px rgba(29,58,69,0.08)"
                  flexShrink={0}
                >
                  <Image
                    src="/logo.png"
                    alt="Enkode Logo"
                    width={48}
                    height={48}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Box>
                <Stack gap={0} minW={0}>
                  <Text
                    fontFamily="'Sora', sans-serif"
                    fontWeight={800}
                    letterSpacing="0.14em"
                    color="white"
                    fontSize={{ base: "0.9rem", md: "0.98rem" }}
                    lineClamp={1}
                  >
                    ENKODE
                  </Text>

                </Stack>
              </HStack>
            </Link>

            {backHref ? (
              <Link
                as={NextLink}
                href={backHref}
                display={{ base: "none", md: "inline-flex" }}
                alignItems="center"
                gap={2}
                px={3}
                h="38px"
                borderRadius="999px"
                border="1px solid rgba(255,255,255,0.16)"
                bg="rgba(255,255,255,0.08)"
                color="white"
                _hover={{ textDecoration: "none", bg: "rgba(255,255,255,0.12)" }}
              >
                <Box as={FaArrowLeft} fontSize="0.8rem" />
                <Text fontSize="0.88rem" fontWeight={600}>
                  {backLabel}
                </Text>
              </Link>
            ) : null}
          </HStack>

          <HStack
            gap={2}
            flex="1"
            justify="center"
            display={{ base: "none", lg: "flex" }}
            minW={0}
          >
            {DESKTOP_LINKS.map((item) => (
              <Link
                key={item.href}
                as={NextLink}
                href={item.href}
                px={3.5}
                py={2}
                borderRadius="12px"
                color="white"
                fontWeight={600}
                fontSize="0.94rem"
                _hover={{ textDecoration: "none", bg: "rgba(34, 199, 169, 0.18)", color: "white" }}
              >
                {item.label}
              </Link>
            ))}
          </HStack>

          <HStack gap={2.5} flexShrink={0}>
            {rightSlot ?? (
              <Link
                as={NextLink}
                href="/request-info"
                display={{ base: "none", md: "inline-flex" }}
                alignItems="center"
                justifyContent="center"
                px={4.5}
                h="42px"
                borderRadius="14px"
                bg={BRAND_ACCENT}
                color="white"
                fontWeight={700}
                boxShadow="0 10px 22px rgba(91, 95, 239, 0.22)"
                _hover={{ textDecoration: "none", transform: "translateY(-1px)", bg: BRAND_ACCENT_HOVER }}
              >
                Request Info
              </Link>
            )}

            <Box display={{ base: "block", lg: "none" }}>
              <Menu.Root>
                <Menu.Trigger asChild>
                  <Button
                    variant="ghost"
                    minW="44px"
                    h="44px"
                    borderRadius="14px"
                    border="1px solid rgba(255,255,255,0.14)"
                    bg="rgba(255,255,255,0.08)"
                    color="white"
                    boxShadow="0 8px 18px rgba(8,12,20,0.16)"
                    _hover={{ bg: "rgba(255,255,255,0.12)" }}
                    aria-label="Open navigation"
                  >
                    <Box as={FaBars} />
                  </Button>
                </Menu.Trigger>
                <Menu.Positioner>
                  <Menu.Content
                    bg="rgba(255, 255, 255, 0.98)"
                    borderColor="rgba(29,58,69,0.08)"
                    borderWidth="1px"
                    borderRadius="18px"
                    boxShadow="0 24px 44px rgba(29,58,69,0.12)"
                    p={2}
                    color={BRAND_TEXT}
                    minW="230px"
                    maxW="calc(100vw - 1.5rem)"
                    maxH="70vh"
                    overflowY="auto"
                  >
                    {MOBILE_LINKS.map((item) => (
                      <Menu.Item key={item.href} value={`mobile-${item.href}`} asChild>
                        <Link
                          as={NextLink}
                          href={item.href}
                          color={BRAND_TEXT}
                          borderRadius="14px"
                          _hover={{ bg: "rgba(34, 199, 169, 0.12)", textDecoration: "none" }}
                        >
                          {item.label}
                        </Link>
                      </Menu.Item>
                    ))}
                  </Menu.Content>
                </Menu.Positioner>
              </Menu.Root>
            </Box>
          </HStack>
        </HStack>
      </Container>
    </Box>
  );
}
