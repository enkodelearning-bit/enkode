import { Box, Button, Container, HStack, Link, Menu, Text } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import type { ReactNode } from "react";
import { FaBars, FaChevronDown } from "react-icons/fa";
import { HeaderPrimaryButton, HeaderSecondaryButton } from "./CtaButtons";
import { BRAND_DARK } from "../lib/brand";
import { CONTAINER_PX } from "../lib/design-system";

type SiteHeaderProps = {
  rightSlot?: ReactNode;
  backHref?: string;
  backLabel?: string;
};

export default function SiteHeader({ rightSlot, backHref, backLabel = "Back to Home" }: SiteHeaderProps) {
  const menuContentProps = {
    bg: "white",
    borderColor: "blackAlpha.200",
    boxShadow: "md",
    p: 1,
    color: "#1F2A37",
    minW: "220px",
    maxW: "calc(100vw - 1.5rem)",
    maxH: { base: "70vh", md: "unset" },
    overflowY: "auto" as const,
  };

  return (
    <Box bg={BRAND_DARK} borderBottom="1px solid" borderColor="blackAlpha.200">
      <Container maxW="7xl" py={{ base: 3, md: 4 }} px={CONTAINER_PX}>
        <HStack gap={{ base: 3, md: 6 }} align="center">
          <Link as={NextLink} href="/" _hover={{ textDecoration: "none" }} minW={0}>
            <HStack gap={{ base: 2, md: 3 }} minW={0}>
              <Box
                w={{ base: 10, md: 12 }}
                h={{ base: 10, md: 12 }}
                borderRadius="full"
                overflow="hidden"
                bg="white"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Image
                  src="/logo.png"
                  alt="Enkode Logo"
                  width={48}
                  height={48}
                  style={{ borderRadius: "999px", objectFit: "cover" }}
                />
              </Box>
              <Text
                fontWeight="bold"
                letterSpacing="wide"
                color="white"
                fontSize={{ base: "sm", md: "md" }}
                lineClamp={1}
              >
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
                <Menu.Content {...menuContentProps}>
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
                <Menu.Content {...menuContentProps}>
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
                <Menu.Content {...menuContentProps}>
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
            {rightSlot ?? (
              <HStack gap={3} display={{ base: "none", md: "flex" }}>
                <HeaderPrimaryButton asChild>
                  <NextLink href="/request-info">Enroll Now</NextLink>
                </HeaderPrimaryButton>
                <HeaderSecondaryButton asChild>
                  <NextLink href="/request-info">Request Info</NextLink>
                </HeaderSecondaryButton>
              </HStack>
            )}
            {backHref ? (
              <HeaderPrimaryButton asChild display={{ base: "none", md: "inline-flex" }}>
                <NextLink href={backHref}>{backLabel}</NextLink>
              </HeaderPrimaryButton>
            ) : null}
            <Box display={{ base: "block", md: "none" }}>
              <Menu.Root>
                <Menu.Trigger asChild>
                  <Button
                    variant="ghost"
                    color="white"
                    _hover={{ bg: "whiteAlpha.200" }}
                    minW="44px"
                    h="44px"
                    aria-label="Open navigation"
                  >
                    <Box as={FaBars} />
                  </Button>
                </Menu.Trigger>
                <Menu.Positioner>
                  <Menu.Content {...menuContentProps}>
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
