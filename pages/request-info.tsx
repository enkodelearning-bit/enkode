import {
  Box,
  Container,
  Field,
  Input,
  NativeSelect,
  SimpleGrid,
  Text,
  Textarea,
  Stack,
} from "@chakra-ui/react";
import type { GetStaticProps } from "next";
import NextLink from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { PrimaryCtaButton, SecondaryCtaButton } from "../components/CtaButtons";
import PageIntro from "../components/PageIntro";
import SiteHeader from "../components/SiteHeader";
import SurfaceCard from "../components/SurfaceCard";
import {
  BRAND_ACCENT,
  BRAND_ACCENT_SOFT,
  BRAND_MUTED,
  BRAND_PAPER,
  BRAND_SURFACE,
  BRAND_TEXT,
  SECTION_ALT_BG,
} from "../lib/brand";
import { CONTAINER_PX, PAGE_SECTION_PAD, SECTION_GRID_GAP } from "../lib/design-system";

const defaultForm = {
  parentName: "",
  studentName: "",
  email: "",
  phone: "",
  age: "",
  program: "",
  contact: "Email",
  message: "",
};

type RequestInfoPageProps = {
  freeSessionTitles: string[];
  paidCourseTitles: string[];
  generalOptions: string[];
};

export const getStaticProps: GetStaticProps<RequestInfoPageProps> = async () => {
  const { getRequestInfoProgramGroups } = await import("../lib/programs");

  return {
    props: await getRequestInfoProgramGroups(),
    revalidate: 60,
  };
};

export default function RequestInfoPage({
  freeSessionTitles,
  paidCourseTitles,
  generalOptions,
}: RequestInfoPageProps) {
  const router = useRouter();
  const [form, setForm] = useState(defaultForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submittedProgram, setSubmittedProgram] = useState("");
  const validProgramOptions = useMemo(
    () => [...freeSessionTitles, ...paidCourseTitles, ...generalOptions],
    [freeSessionTitles, paidCourseTitles, generalOptions],
  );

  const fieldRootStyles = {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  };

  const labelStyles = {
    fontWeight: "semibold",
    color: BRAND_TEXT,
    fontSize: "sm",
    letterSpacing: "0.01em",
  };

  const inputStyles = {
    bg: "white",
    borderColor: "blackAlpha.200",
    borderRadius: "md",
    h: "48px",
    _focusVisible: { borderColor: BRAND_ACCENT, boxShadow: `0 0 0 1px ${BRAND_ACCENT}` },
  };

  const selectStyles = {
    bg: "white",
    borderColor: "blackAlpha.200",
    borderRadius: "md",
    h: "48px",
    px: 3,
    _focusVisible: { borderColor: BRAND_ACCENT, boxShadow: `0 0 0 1px ${BRAND_ACCENT}` },
  };

  const handleChange = (field: keyof typeof defaultForm) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  useEffect(() => {
    if (!router.isReady) {
      return;
    }

    const program = Array.isArray(router.query.program) ? router.query.program[0] : router.query.program;

    if (!program || !validProgramOptions.includes(program)) {
      return;
    }

    setForm((prev) => (prev.program === program ? prev : { ...prev, program }));
  }, [router.isReady, router.query.program, validProgramOptions]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("submitting");
    try {
      const response = await fetch("/api/request-info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        throw new Error("Request failed");
      }
      setSubmittedProgram(form.program || "Enkode programs");
      setStatus("success");
      setForm(defaultForm);
    } catch {
      setStatus("error");
    }
  };

  return (
    <Box bg={BRAND_PAPER} minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SiteHeader />

      <Box py={PAGE_SECTION_PAD}>
        <Container maxW="6xl" px={CONTAINER_PX}>
          <PageIntro
            badge="Request Info"
            title="Tell us about your student"
            description="Share a few details and our team will follow up with class recommendations and scheduling options."
            align="center"
          />

          {form.program ? (
            <SurfaceCard
              mt={8}
              bg={BRAND_SURFACE}
              border="1px solid"
              borderColor={BRAND_ACCENT_SOFT}
              px={{ base: 5, md: 6 }}
              py={{ base: 4, md: 5 }}
            >
              <Text fontWeight="bold" color={BRAND_TEXT}>
                Requesting information about: {form.program}
              </Text>
              <Text color={BRAND_MUTED} mt={1}>
                We&apos;ll use this to tailor the follow-up and share the most relevant next steps.
              </Text>
            </SurfaceCard>
          ) : null}

          <SurfaceCard
            mt={10}
            bg={SECTION_ALT_BG}
            p={{ base: 6, md: 8 }}
          >
            <form onSubmit={handleSubmit}>
              <SimpleGrid
                columns={{ base: 1, md: 2 }}
                columnGap={SECTION_GRID_GAP}
                rowGap={SECTION_GRID_GAP}
              >
                <Field.Root required {...fieldRootStyles}>
                  <Field.Label {...labelStyles}>
                    Parent or guardian name <Field.RequiredIndicator color="red.500" />
                  </Field.Label>
                  <Input
                    value={form.parentName}
                    onChange={handleChange("parentName")}
                    required
                    {...inputStyles}
                  />
                </Field.Root>
                <Field.Root required {...fieldRootStyles}>
                  <Field.Label {...labelStyles}>
                    Student name <Field.RequiredIndicator color="red.500" />
                  </Field.Label>
                  <Input
                    value={form.studentName}
                    onChange={handleChange("studentName")}
                    required
                    {...inputStyles}
                  />
                </Field.Root>
                <Field.Root required {...fieldRootStyles}>
                  <Field.Label {...labelStyles}>
                    Email <Field.RequiredIndicator color="red.500" />
                  </Field.Label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={handleChange("email")}
                    required
                    {...inputStyles}
                  />
                </Field.Root>
                <Field.Root {...fieldRootStyles}>
                  <Field.Label {...labelStyles}>
                    Phone
                  </Field.Label>
                  <Input
                    value={form.phone}
                    onChange={handleChange("phone")}
                    {...inputStyles}
                  />
                </Field.Root>
                <Field.Root required {...fieldRootStyles}>
                  <Field.Label {...labelStyles}>
                    Student age <Field.RequiredIndicator color="red.500" />
                  </Field.Label>
                  <Input
                    value={form.age}
                    onChange={handleChange("age")}
                    required
                    {...inputStyles}
                  />
                </Field.Root>
                <Field.Root {...fieldRootStyles}>
                  <Field.Label {...labelStyles}>
                    Program of interest
                  </Field.Label>
                  <NativeSelect.Root>
                    <NativeSelect.Field
                      value={form.program}
                      onChange={handleChange("program")}
                      {...selectStyles}
                    >
                      <option value="">Select a program</option>
                      <optgroup label="Free Sessions">
                        {freeSessionTitles.map((title) => (
                          <option key={title}>{title}</option>
                        ))}
                      </optgroup>
                      <optgroup label="Paid Courses">
                        {paidCourseTitles.map((title) => (
                          <option key={title}>{title}</option>
                        ))}
                      </optgroup>
                      {generalOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </NativeSelect.Field>
                    <NativeSelect.Indicator color={BRAND_MUTED} />
                  </NativeSelect.Root>
                </Field.Root>
                <Field.Root {...fieldRootStyles}>
                  <Field.Label {...labelStyles}>
                    Preferred contact method
                  </Field.Label>
                  <NativeSelect.Root>
                    <NativeSelect.Field
                      value={form.contact}
                      onChange={handleChange("contact")}
                      {...selectStyles}
                    >
                      <option>Email</option>
                      <option>Phone</option>
                    </NativeSelect.Field>
                    <NativeSelect.Indicator color={BRAND_MUTED} />
                  </NativeSelect.Root>
                </Field.Root>
                <Field.Root gridColumn={{ base: "auto", md: "1 / -1" }} {...fieldRootStyles}>
                  <Field.Label {...labelStyles}>
                    Anything else we should know?
                  </Field.Label>
                  <Textarea
                    rows={4}
                    value={form.message}
                    onChange={handleChange("message")}
                    bg="white"
                    borderColor="blackAlpha.200"
                    borderRadius="md"
                    minH="130px"
                    _focusVisible={{ borderColor: BRAND_ACCENT, boxShadow: `0 0 0 1px ${BRAND_ACCENT}` }}
                  />
                </Field.Root>
              </SimpleGrid>

              <Stack direction={{ base: "column", sm: "row" }} gap={4} mt={6}>
                <PrimaryCtaButton type="submit" size="lg" loading={status === "submitting"}>
                  Submit Request
                </PrimaryCtaButton>
              </Stack>
              <Text fontSize="sm" color={BRAND_MUTED} mt={4}>
                Your information is used only to respond to this request and share relevant Enkode
                program details. We do not sell or share your data.
              </Text>

              {status === "success" ? (
                <SurfaceCard
                  mt={5}
                  bg="green.50"
                  border="1px solid"
                  borderColor="green.200"
                  p={5}
                >
                  <Text color="green.700" fontWeight="bold">
                    Thanks! Your request was submitted successfully.
                  </Text>
                  <Text mt={1} color={BRAND_MUTED}>
                    We received your interest in {submittedProgram} and will follow up soon with
                    the most relevant next steps.
                  </Text>
                  <Stack direction={{ base: "column", sm: "row" }} gap={3} mt={4}>
                    <SecondaryCtaButton asChild size="sm">
                      <NextLink href="/courses">View All Courses</NextLink>
                    </SecondaryCtaButton>
                    <SecondaryCtaButton asChild size="sm">
                      <NextLink href="/free-sessions">View Free Sessions</NextLink>
                    </SecondaryCtaButton>
                  </Stack>
                </SurfaceCard>
              ) : null}
              {status === "error" ? (
                <Text mt={4} color="red.600">
                  Something went wrong. Please try again or email hello@enkodelearn.com.
                </Text>
              ) : null}
            </form>
          </SurfaceCard>
        </Container>
      </Box>
    </Box>
  );
}
