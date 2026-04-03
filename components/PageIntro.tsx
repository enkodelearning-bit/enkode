import { Heading, Stack, Text, type StackProps } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { PAGE_DESCRIPTION_PROPS, PAGE_TITLE_PROPS } from "../lib/design-system";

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
      gap={{ base: 3, md: 4 }}
      textAlign={centered ? { base: "left", md: "center" } : "left"}
      maxW={centered ? undefined : "3xl"}
      {...props}
    >
      {badge ? (
        <Text
          fontSize="0.78rem"
          fontWeight={800}
          letterSpacing="0.14em"
          textTransform="uppercase"
          color="#5B5FEF"
        >
          {badge}
        </Text>
      ) : null}
      <Heading {...PAGE_TITLE_PROPS}>{title}</Heading>
      {description ? (
        <Text {...PAGE_DESCRIPTION_PROPS} maxW="2xl" mx={centered ? { base: 0, md: "auto" } : 0}>
          {description}
        </Text>
      ) : null}
    </Stack>
  );
}
