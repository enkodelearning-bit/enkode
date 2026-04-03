import { Box, Button, Container, Heading, HStack, Stack, Text } from "@chakra-ui/react";
import { SECTION_ALT_BG } from "../../lib/brand";

type AdminHeaderProps = {
  email: string;
  onLogout: () => void;
};

export default function AdminHeader({ email, onLogout }: AdminHeaderProps) {
  return (
    <Box py={{ base: 10, md: 14 }} bg={SECTION_ALT_BG}>
      <Container maxW="7xl" px={{ base: 5, md: 8 }}>
        <Stack gap={4}>
          <Text
            fontSize="0.8rem"
            fontWeight={800}
            letterSpacing="0.16em"
            textTransform="uppercase"
            color="#1E4FA3"
          >
            Admin Portal
          </Text>
          <Heading size="2xl" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
            Create Enkode content securely
          </Heading>
          <Text color="gray.600" maxW="3xl">
            Signed in as {email}. Every create action is verified server-side with your Supabase session and allowed
            admin email before anything is written.
          </Text>
          <HStack gap={3} wrap="wrap">
            <Button bg="#16335B" color="white" borderRadius="full" _hover={{ bg: "#102748" }} onClick={onLogout}>
              Log Out
            </Button>
          </HStack>
        </Stack>
      </Container>
    </Box>
  );
}
