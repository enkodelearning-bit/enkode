import { Box, Button, Container, HStack, Link, Menu, Text } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import type { ReactNode } from "react";
import { FaBars, FaChevronDown } from "react-icons/fa";
import { BRAND_DARK } from "../lib/brand";

type SiteHeaderProps = {
  rightSlot?: ReactNode;
  backHref?: string;
  backLabel?: string;
};

export default function SiteHeader({ rightSlot, backHref, backLabel = "Back to Home" }: SiteHeaderProps) {
  return (
    <Box bg={BRAND_DARK} borderBottom="1px solid" borderColor="blackAlpha.200">
      <Container maxW="7xl" py={4} px={{ base: 5, md: 8 }}>
        <HStack gap={6} align="center">
          <Link as={NextLink} href="/" _hover={{ textDecoration: "none" }}>
            <HStack gap={3}>
            <Box
              w={12}
              h={12}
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
              <Text fontWeight="bold" letterSpacing="wide" color="white">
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
                <Menu.Content bg="white" borderColor="blackAlpha.200" boxShadow="md" p={1} color="#1F2A37">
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
                <Menu.Content bg="white" borderColor="blackAlpha.200" boxShadow="md" p={1} color="#1F2A37">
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
                <Menu.Content bg="white" borderColor="blackAlpha.200" boxShadow="md" p={1} color="#1F2A37">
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
                <Button
                  asChild
                  size="sm"
                  bg="white"
                  color="#1F2A37"
                  _hover={{ transform: "translateY(-1px)", bg: "#F2F5F9" }}
                >
                  <NextLink href="/request-info">Enroll Now</NextLink>
                </Button>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  borderColor="white"
                  color="white"
                  _hover={{ bg: "whiteAlpha.200" }}
                >
                  <NextLink href="/request-info">Request Info</NextLink>
                </Button>
              </HStack>
            )}
            {backHref ? (
              <Button
                asChild
                size="sm"
                bg="white"
                color="#1F2A37"
                _hover={{ bg: "#F2F5F9" }}
              >
                <NextLink href={backHref}>{backLabel}</NextLink>
              </Button>
            ) : null}
            <Box display={{ base: "block", md: "none" }}>
              <Menu.Root>
                <Menu.Trigger asChild>
                  <Button variant="ghost" color="white" _hover={{ bg: "whiteAlpha.200" }}>
                    <Box as={FaBars} />
                  </Button>
                </Menu.Trigger>
                <Menu.Positioner>
                  <Menu.Content bg="white" borderColor="blackAlpha.200" boxShadow="md" p={1} color="#1F2A37">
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
