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
import Head from "next/head";
import SiteHeader from "../components/SiteHeader";
import {
  BRAND_TEAL,
  BRAND_AMBER,
  BRAND_AMBER_HOVER,
  SECTION_ALT_BG,
} from "../lib/brand";

/* Replace with your real Google Form link */
const FREE_CLASS_FORM = "https://forms.gle/YOUR_FORM_LINK";

export default function FreeClassPage() {
  return (
    <>
      <Head>
        <title>Free Live Class | Enkode</title>
        <meta
          name="description"
          content="Free 45-minute live class for parents and kids on how children actually learn coding and what to avoid."
        />
      </Head>

      <Box bg="white" minH="100vh">
        <SiteHeader backHref="/" />

        <Box py={{ base: 10, md: 16 }}>
          <Container maxW="7xl" px={{ base: 5, md: 8 }}>
            <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 10, md: 14 }} alignItems="start">
              <Stack gap={5}>
                <Badge bg={BRAND_TEAL} color="white" alignSelf="start" px={3} py={1} borderRadius="full">
                  Free Live Class
                </Badge>

                <Heading size="2xl" fontFamily="'Sora', sans-serif">
                  How Kids Actually Learn Coding
                </Heading>

                <Text fontSize="lg" color="gray.700">
                  A free 45-minute live session for parents and kids (ages 10-16)
                  explaining how coding should be taught and what most classes
                  get wrong.
                </Text>

                <Stack gap={3}>
                  <Text>Why memorizing syntax does not work</Text>
                  <Text>How kids should think before they code</Text>
                  <Text>What skills actually matter long-term</Text>
                  <Text>How to choose the right coding class</Text>
                </Stack>

                <Text fontSize="md" color="gray.600">
                  No prior coding experience needed. Parents are encouraged to attend
                  with their child.
                </Text>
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
                  <Text fontWeight="bold">Session length</Text>
                  <Text color="gray.600">45 minutes</Text>
                  <Box h="1px" bg="blackAlpha.200" />
                  <Text fontWeight="bold">Audience</Text>
                  <Text color="gray.600">Parents and kids (ages 10-16)</Text>
                  <Box h="1px" bg="blackAlpha.200" />
                  <Button
                    asChild
                    size="lg"
                    bg={BRAND_AMBER}
                    color="black"
                    _hover={{ bg: BRAND_AMBER_HOVER }}
                  >
                    <a href={FREE_CLASS_FORM} target="_blank" rel="noopener noreferrer">
                      Reserve My Free Spot
                    </a>
                  </Button>
                </Stack>
              </Box>
            </SimpleGrid>
          </Container>
        </Box>
      </Box>
    </>
  );
}

