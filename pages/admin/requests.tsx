import {
  Badge,
  Box,
  Container,
  Heading,
  HStack,
  Stack,
  Table,
  Text,
} from "@chakra-ui/react";
import type { GetServerSideProps } from "next";
import { createClient } from "@supabase/supabase-js";
import SiteHeader from "../../components/SiteHeader";
import { BRAND_TEAL, SECTION_ALT_BG } from "../../lib/brand";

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

type RequestsPageProps = {
  rows: RequestInfoRow[];
  error?: string | null;
  unauthorized?: boolean;
  missingConfig?: boolean;
  missingAuth?: boolean;
};

const formatTimestamp = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toISOString().replace("T", " ").slice(0, 16) + " UTC";
};

export const getServerSideProps: GetServerSideProps<RequestsPageProps> = async ({ req, res }) => {
  const adminUser = process.env.ADMIN_USER;
  const adminPass = process.env.ADMIN_PASSWORD;

  if (!adminUser || !adminPass) {
    return { props: { rows: [], missingAuth: true } };
  }

  if (adminUser && adminPass) {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Basic ")) {
      res.setHeader("WWW-Authenticate", "Basic realm=\"Enkode Admin\"");
      res.statusCode = 401;
      return { props: { rows: [], unauthorized: true } };
    }

    const decoded = Buffer.from(auth.split(" ")[1], "base64").toString("utf-8");
    const [user, pass] = decoded.split(":");
    if (user !== adminUser || pass !== adminPass) {
      res.setHeader("WWW-Authenticate", "Basic realm=\"Enkode Admin\"");
      res.statusCode = 401;
      return { props: { rows: [], unauthorized: true } };
    }
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    return { props: { rows: [], missingConfig: true } };
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false },
  });

  const { data, error } = await supabase
    .from("request_info")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    return { props: { rows: [], error: "Database error while loading requests." } };
  }

  return { props: { rows: data ?? [] } };
};

export default function RequestsPage({
  rows,
  error,
  unauthorized,
  missingConfig,
  missingAuth,
}: RequestsPageProps) {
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
            <Text color="gray.600">
              Latest requests collected from the Request Info form.
            </Text>
            <HStack gap={3}>
              <Badge colorScheme="blue">{rows.length} total</Badge>
            </HStack>
          </Stack>
        </Container>
      </Box>

      <Box py={{ base: 10, md: 14 }}>
        <Container maxW="7xl" px={{ base: 5, md: 8 }}>
          {unauthorized ? (
            <Box
              bg="white"
              border="1px solid"
              borderColor="red.200"
              borderRadius="xl"
              p={6}
            >
              <Heading size="md" color="red.600">
                Unauthorized
              </Heading>
              <Text mt={2} color="gray.600">
                Admin credentials are required to view submissions.
              </Text>
            </Box>
          ) : null}

          {missingAuth ? (
            <Box
              bg="white"
              border="1px solid"
              borderColor="orange.200"
              borderRadius="xl"
              p={6}
              mb={6}
            >
              <Heading size="md" color="orange.600">
                Admin access not configured
              </Heading>
              <Text mt={2} color="gray.600">
                Set ADMIN_USER and ADMIN_PASSWORD to protect this page.
              </Text>
            </Box>
          ) : null}

          {missingConfig ? (
            <Box
              bg="white"
              border="1px solid"
              borderColor="orange.200"
              borderRadius="xl"
              p={6}
              mb={6}
            >
              <Heading size="md" color="orange.600">
                Supabase not configured
              </Heading>
              <Text mt={2} color="gray.600">
                Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to load submissions.
              </Text>
            </Box>
          ) : null}

          {error ? (
            <Box
              bg="white"
              border="1px solid"
              borderColor="red.200"
              borderRadius="xl"
              p={6}
              mb={6}
            >
              <Heading size="md" color="red.600">
                {error}
              </Heading>
            </Box>
          ) : null}

          {!unauthorized && !missingConfig && !missingAuth ? (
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
