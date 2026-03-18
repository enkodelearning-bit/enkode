import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Stack,
  Badge,
  SimpleGrid,
} from "@chakra-ui/react";
import SiteHeader from "../../../components/SiteHeader";
import {
  BRAND_TEAL,
  BRAND_ACCENT,
  BRAND_ACCENT_HOVER,
  SECTION_ALT_BG,
} from "../../../lib/brand";

export default function BlenderDiscovery() {
  return (
    <Box bg="white" minH="100vh">
      <SiteHeader backHref="/" />

      <Box py={{ base: 10, md: 16 }}>
        <Container maxW="7xl" px={{ base: 5, md: 8 }}>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 10, md: 14 }} alignItems="start">
            <Stack gap={5}>
              <Badge bg={BRAND_TEAL} color="white" alignSelf="start" px={3} py={1} borderRadius="full">
                Free Discovery Class
              </Badge>

              <Heading size="2xl" fontFamily="'Sora', sans-serif">
                Free Animation and 3D Design Discovery Class (Ages 12-16)
              </Heading>

              <Text fontSize="lg" color="gray.700">
                A fun, beginner-friendly class where students explore the world of 3D
                animation using Blender. Kids will learn how animated movies and games
                are made by creating simple 3D objects and animations.
              </Text>

              <Stack gap={3}>
                <Text>Live instructor-led session with step-by-step guidance</Text>
                <Text>Beginner-friendly introduction to Blender</Text>
                <Text>Hands-on 3D creation in real time</Text>
                <Text>Creative confidence from turning ideas into visuals</Text>
              </Stack>
            </Stack>

            <Box
              bg={SECTION_ALT_BG}
              borderRadius="2xl"
              p={{ base: 6, md: 8 }}
              border="1px solid"
              borderColor="blackAlpha.100"
              boxShadow="sm"
            >
              <Stack gap={4}>
                <Text fontWeight="bold">Class date</Text>
                <Text color="gray.600">February 7, 2026</Text>
                <Box h="1px" bg="blackAlpha.200" />
                <Text fontWeight="bold">Format</Text>
                <Text color="gray.600">Live, small-group instruction</Text>
                <Box h="1px" bg="blackAlpha.200" />
                <Button
                  asChild
                  bg={BRAND_ACCENT}
                  color="white"
                  _hover={{ bg: BRAND_ACCENT_HOVER }}
                >
                  <a href="https://forms.gle/gCExxasQPgN2SvSE9">Register Now</a>
                </Button>
              </Stack>
            </Box>
          </SimpleGrid>
        </Container>
      </Box>
    </Box>
  );
}

