import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Spinner,
  Stack,
  Table,
  Text,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import SiteHeader from "../../components/SiteHeader";
import { BRAND_TEAL, SECTION_ALT_BG } from "../../lib/brand";
import { getSupabaseBrowserClient } from "../../lib/supabase-browser";

type RequestInfoRow = {
  id: string;
  parent_name: string;
  student_name: string;
  email: string;
  phone: string | null;
  age: string;
  program: string | null;
  contact: string | null;
  message: string | null;
  created_at: string;
};

type DashboardData = {
  email: string;
};

const formatTimestamp = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toISOString().replace("T", " ").slice(0, 16) + " UTC";
};

export default function RequestsPage() {
  const router = useRouter();
  const [rows, setRows] = useState<RequestInfoRow[]>([]);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [pageError, setPageError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const supabase = getSupabaseBrowserClient();

    async function bootstrap() {
      try {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;

        if (!token) {
          router.replace("/admin/login");
          return;
        }

        const [meResponse, requestsResponse] = await Promise.all([
          fetch("/api/admin/me", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch("/api/admin/requests", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        if (!meResponse.ok || !requestsResponse.ok) {
          await supabase.auth.signOut();
          router.replace("/admin/login?reason=auth");
          return;
        }

        const mePayload = (await meResponse.json()) as DashboardData;
        const requestsPayload = (await requestsResponse.json()) as RequestInfoRow[];

        if (!isMounted) {
          return;
        }

        setAdminEmail(mePayload.email);
        setRows(requestsPayload);
      } catch (error) {
        if (isMounted) {
          setPageError(error instanceof Error ? error.message : "Unable to load request submissions.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    bootstrap();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.access_token) {
        router.replace("/admin/login");
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  async function handleSignOut() {
    const supabase = getSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SiteHeader />

      <Box py={{ base: 10, md: 16 }} bg={SECTION_ALT_BG}>
        <Container maxW="7xl" px={{ base: 5, md: 8 }}>
          <Stack gap={3}>
            <Text
              fontSize="sm"
              letterSpacing="0.2em"
              textTransform="uppercase"
              color={BRAND_TEAL}
              fontWeight="bold"
            >
              Admin
            </Text>
            <Heading size="2xl" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
              Request Info Submissions
            </Heading>
            <Text color="gray.600">Latest requests collected from the Request Info form.</Text>
            <HStack gap={3} flexWrap="wrap">
              <Badge colorScheme="blue">{rows.length} total</Badge>
              {adminEmail ? <Text color="gray.600">Signed in as {adminEmail}</Text> : null}
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                Sign Out
              </Button>
            </HStack>
          </Stack>
        </Container>
      </Box>

      <Box py={{ base: 10, md: 14 }}>
        <Container maxW="7xl" px={{ base: 5, md: 8 }}>
          {isLoading ? (
            <Box py={20} textAlign="center">
              <Spinner size="lg" color={BRAND_TEAL} />
            </Box>
          ) : null}

          {pageError ? (
            <Box bg="white" border="1px solid" borderColor="red.200" borderRadius="xl" p={6}>
              <Heading size="md" color="red.600">
                Unable to load requests
              </Heading>
              <Text mt={2} color="gray.600">
                {pageError}
              </Text>
            </Box>
          ) : null}

          {!isLoading && !pageError ? (
            <Table.ScrollArea border="1px solid" borderColor="blackAlpha.200" borderRadius="xl">
              <Table.Root size="sm">
                <Table.Header>
                  <Table.Row bg="gray.50">
                    <Table.ColumnHeader>Submitted</Table.ColumnHeader>
                    <Table.ColumnHeader>Parent</Table.ColumnHeader>
                    <Table.ColumnHeader>Student</Table.ColumnHeader>
                    <Table.ColumnHeader>Email</Table.ColumnHeader>
                    <Table.ColumnHeader>Phone</Table.ColumnHeader>
                    <Table.ColumnHeader>Age</Table.ColumnHeader>
                    <Table.ColumnHeader>Program</Table.ColumnHeader>
                    <Table.ColumnHeader>Contact</Table.ColumnHeader>
                    <Table.ColumnHeader>Message</Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {rows.length === 0 ? (
                    <Table.Row>
                      <Table.Cell colSpan={9}>
                        <Text color="gray.600">No requests yet.</Text>
                      </Table.Cell>
                    </Table.Row>
                  ) : null}
                  {rows.map((row) => (
                    <Table.Row key={row.id}>
                      <Table.Cell>
                        <Text fontSize="xs" color="gray.600">
                          {formatTimestamp(row.created_at)}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Text fontWeight="semibold">{row.parent_name}</Text>
                      </Table.Cell>
                      <Table.Cell>{row.student_name}</Table.Cell>
                      <Table.Cell>{row.email}</Table.Cell>
                      <Table.Cell>{row.phone ?? "-"}</Table.Cell>
                      <Table.Cell>{row.age}</Table.Cell>
                      <Table.Cell>{row.program ?? "-"}</Table.Cell>
                      <Table.Cell>{row.contact ?? "-"}</Table.Cell>
                      <Table.Cell maxW="280px">
                        <Text lineClamp={2}>{row.message || "-"}</Text>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>
            </Table.ScrollArea>
          ) : null}
        </Container>
      </Box>
    </Box>
  );
}
