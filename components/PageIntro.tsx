import { Heading, Stack, Text, type StackProps } from "@chakra-ui/react";
import type { ReactNode } from "react";
import EyebrowBadge from "./EyebrowBadge";
import { PAGE_TITLE_PROPS } from "../lib/design-system";

type PageIntroProps = StackProps & {
  badge?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
};

export default function PageIntro({
  badge,
  title,
  description,
  align = "left",
  ...props
}: PageIntroProps) {
  const centered = align === "center";

  return (
    <Stack
      gap={4}
      textAlign={centered ? { base: "left", md: "center" } : "left"}
      maxW={centered ? undefined : "3xl"}
      {...props}
    >
      {badge ? (
        <EyebrowBadge alignSelf={centered ? { base: "start", md: "center" } : "flex-start"}>
          {badge}
        </EyebrowBadge>
      ) : null}
      <Heading {...PAGE_TITLE_PROPS}>{title}</Heading>
      {description ? (
        <Text color="gray.600" fontSize="lg" maxW="2xl" mx={centered ? { base: 0, md: "auto" } : 0}>
          {description}
        </Text>
      ) : null}
    </Stack>
  );
}
