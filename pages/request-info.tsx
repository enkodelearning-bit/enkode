import {
  Box,
  Button,
  Container,
  Field,
  Heading,
  Input,
  NativeSelect,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import SiteHeader from "../components/SiteHeader";
import {
  BRAND_ACCENT,
  BRAND_AMBER,
  BRAND_AMBER_HOVER,
  BRAND_TEAL,
  SECTION_ALT_BG,
} from "../lib/brand";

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

export default function RequestInfoPage() {
  const [form, setForm] = useState(defaultForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const fieldRootStyles = {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  };

  const labelStyles = {
    fontWeight: "semibold",
    color: "#1F2A37",
    fontSize: "sm",
    letterSpacing: "0.01em",
  };

  const inputStyles = {
    bg: "white",
    borderColor: "blackAlpha.200",
    borderRadius: "md",
    h: "48px",
    _focusVisible: { borderColor: BRAND_ACCENT, boxShadow: "0 0 0 1px #1E4FA3" },
  };

  const selectStyles = {
    bg: "white",
    borderColor: "blackAlpha.200",
    borderRadius: "md",
    h: "48px",
    px: 3,
    _focusVisible: { borderColor: BRAND_ACCENT, boxShadow: "0 0 0 1px #1E4FA3" },
  };

  const handleChange = (field: keyof typeof defaultForm) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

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
      setStatus("success");
      setForm(defaultForm);
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SiteHeader />

      <Box py={{ base: 12, md: 18 }}>
        <Container maxW="6xl" px={{ base: 5, md: 8 }}>
          <Stack gap={4} textAlign={{ base: "left", md: "center" }}>
            <Text
              fontSize="sm"
              letterSpacing="0.2em"
              textTransform="uppercase"
              color={BRAND_TEAL}
              fontWeight="bold"
            >
              Request Info
            </Text>
            <Heading size="2xl" fontFamily="'Sora', sans-serif">
              Tell us about your student
            </Heading>
            <Text color="gray.600" maxW="2xl" mx={{ base: 0, md: "auto" }}>
              Share a few details and our team will follow up with class recommendations
              and scheduling options.
            </Text>
          </Stack>

          <Box
            mt={10}
            bg={SECTION_ALT_BG}
            borderRadius="2xl"
            border="1px solid"
            borderColor="blackAlpha.100"
            boxShadow="sm"
            p={{ base: 6, md: 8 }}
          >
            <form onSubmit={handleSubmit}>
              <SimpleGrid
                columns={{ base: 1, md: 2 }}
                columnGap={{ base: 6, md: 7 }}
                rowGap={{ base: 6, md: 8 }}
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
                      placeholder="Select a program"
                      {...selectStyles}
                    >
                      <option>Free Sessions</option>
                      <option>All Courses</option>
                      <option>Not sure yet</option>
                    </NativeSelect.Field>
                    <NativeSelect.Indicator color="gray.500" />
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
                    <NativeSelect.Indicator color="gray.500" />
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
                    _focusVisible={{ borderColor: BRAND_ACCENT, boxShadow: "0 0 0 1px #1E4FA3" }}
                  />
                </Field.Root>
              </SimpleGrid>

              <Stack direction={{ base: "column", sm: "row" }} gap={4} mt={6}>
                <Button
                  type="submit"
                  size="lg"
                  bg={BRAND_AMBER}
                  color="black"
                  _hover={{ bg: BRAND_AMBER_HOVER }}
                  loading={status === "submitting"}
                >
                  Submit Request
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  borderColor={BRAND_ACCENT}
                  color={BRAND_ACCENT}
                  _hover={{ bg: "blue.50" }}
                >
                  <NextLink href="/courses">All Courses</NextLink>
                </Button>
              </Stack>
              <Text fontSize="sm" color="gray.600" mt={4}>
                Your information is used only to respond to this request and share relevant Enkode
                program details. We do not sell or share your data.
              </Text>

              {status === "success" ? (
                <Text mt={4} color="green.600">
                  Thanks! We received your request and will follow up shortly.
                </Text>
              ) : null}
              {status === "error" ? (
                <Text mt={4} color="red.600">
                  Something went wrong. Please try again or email hello@enkodelearn.com.
                </Text>
              ) : null}
            </form>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
