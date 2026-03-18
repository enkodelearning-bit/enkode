import {
  Badge,
  Box,
  Container,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { BRAND_ACCENT, BRAND_TEAL, SECTION_ALT_BG } from "../lib/brand";

const blogPosts = [
  {
    title: "2026 Summer Calendar is Here",
    readTime: "6 min read",
    category: "Announcements",
    image: "/blog-1.jpg",
    excerpt: "Check out the new calendar, upcoming sessions, and what students can build this year.",
  },
  {
    title: "Staff Leadership Update",
    readTime: "4 min read",
    category: "Team",
    image: "/blog-2.jpg",
    excerpt: "Meet the instructors shaping our next cohort and the skills they bring to the classroom.",
  },
  {
    title: "Last Chance to Save on Summer 2026",
    readTime: "4 min read",
    category: "Updates",
    image: "/blog-3.jpg",
    excerpt: "Final reminder for early enrollments and limited-time cohort pricing.",
  },
];

export default function BlogsPage() {
  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SiteHeader />

      <Box py={{ base: 10, md: 16 }} bg={SECTION_ALT_BG}>
        <Container maxW="7xl" px={{ base: 5, md: 8 }}>
          <Stack gap={4} textAlign={{ base: "left", md: "center" }}>
            <Badge bg={BRAND_TEAL} color="white" alignSelf={{ base: "start", md: "center" }} px={3} py={1} borderRadius="full">
              Blog
            </Badge>
            <Heading size="2xl" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
              Explore All Posts
            </Heading>
            <Text color="gray.600" maxW="2xl" mx={{ base: 0, md: "auto" }}>
              Updates, announcements, and program news from Enkode.
            </Text>
          </Stack>
        </Container>
      </Box>

      <Box py={{ base: 10, md: 14 }} bg="white">
        <Container maxW="7xl" px={{ base: 5, md: 8 }}>
          <SimpleGrid
            columns={{ base: 1, md: 3 }}
            columnGap={{ base: 5, md: 5 }}
            rowGap={{ base: 5, md: 5 }}
          >
            {blogPosts.map((post) => (
              <Box key={post.title} className="course-card">
                <Box className="course-card-media">
                  <Image src={post.image} alt={post.title} width={900} height={620} />
                  <Box className="course-card-badge">Blog</Box>
                </Box>
                <Box className="course-card-body">
                  <Text className="course-card-track">{post.category}</Text>
                  <Heading size="md" className="course-title" mt={2}>
                    {post.title}
                  </Heading>
                  <Text fontSize="sm" color="gray.600" mt={2}>
                    {post.excerpt}
                  </Text>
                  <Text fontSize="xs" color="gray.500" mt={3}>
                    {post.readTime}
                  </Text>
                </Box>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <SiteFooter />

      <style jsx global>{`
        .course-card {
          background: white;
          border-radius: 14px;
          border: 1px solid rgba(15, 23, 42, 0.1);
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .course-card-media {
          position: relative;
          height: 200px;
          overflow: hidden;
          background: #f8fafc;
        }

        .course-card-media :global(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .course-card-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: #e8f5e9;
          color: #1b5e20;
          font-size: 0.7rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
        }

        .course-card-body {
          padding: 18px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .course-card-track {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          font-weight: 700;
          color: ${BRAND_ACCENT};
        }

        .course-title {
          font-family: "Sora", sans-serif;
          font-weight: 700;
          color: #0f172a;
        }
      `}</style>
    </Box>
  );
}
