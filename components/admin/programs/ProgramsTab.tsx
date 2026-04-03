import { Box, Heading, Stack, Text } from "@chakra-ui/react";
import type { ReactNode } from "react";

type ProgramsTabSection = "freeSessions" | "cohorts" | "blogs";

type ProgramsTabProps = {
  activeSection: ProgramsTabSection;
  sectionTitle: string;
  formError: string | null;
  formSuccess: string | null;
  children: ReactNode;
};

export default function ProgramsTab({
  activeSection,
  sectionTitle,
  formError,
  formSuccess,
  children,
}: ProgramsTabProps) {
  if (activeSection === "blogs") {
    return null;
  }

  return (
    <>
      <Stack gap={3} mb={8}>
        <Heading size="lg" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
          {sectionTitle}
        </Heading>
        <Text color="gray.600">
          Keep image fields as public paths like{" "}
          <Text as="span" fontWeight={700}>
            /courses/python.jpg
          </Text>{" "}
          or{" "}
          <Text as="span" fontWeight={700}>
            /blogs/my-post.jpg
          </Text>
          . Program slugs and offering slugs can both be left blank if you want them generated automatically.
        </Text>
        <Text color="gray.600">
          You can now either create a brand-new program or attach another offering to an existing one. Schedule fields
          use real values like{" "}
          <Text as="span" fontWeight={700}>
            2026-07-13
          </Text>
          ,{" "}
          <Text as="span" fontWeight={700}>
            2:00 PM - 3:30 PM
          </Text>
          , and{" "}
          <Text as="span" fontWeight={700}>
            Mon / Wed
          </Text>{" "}
          so the public site can sort and show only current offerings.
        </Text>
        {formError ? <Text color="#b91c1c">{formError}</Text> : null}
        {formSuccess ? <Text color="#166534">{formSuccess}</Text> : null}
      </Stack>

      <Box>{children}</Box>
    </>
  );
}
