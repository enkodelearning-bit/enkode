import { Box, HStack, Heading, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import type { ReactNode } from "react";
import { SecondaryCtaButton } from "./CtaButtons";
import { SECTION_DESCRIPTION_PROPS, SECTION_TITLE_PROPS } from "../lib/design-system";

type SectionHeaderProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
};

export default function SectionHeader({ title, subtitle, ctaLabel, ctaHref }: SectionHeaderProps) {
  return (
    <HStack className="section-header" gap={{ base: 3, md: 4 }}>
      <Box>
        <Heading {...SECTION_TITLE_PROPS}>{title}</Heading>
        {subtitle ? (
          <Text {...SECTION_DESCRIPTION_PROPS} mt={2} maxW="2xl">
            {subtitle}
          </Text>
        ) : null}
      </Box>
      {ctaLabel ? (
        <SecondaryCtaButton asChild={!!ctaHref} className="section-cta" size="sm">
          {ctaHref ? <NextLink href={ctaHref}>{ctaLabel}</NextLink> : ctaLabel}
        </SecondaryCtaButton>
      ) : null}
    </HStack>
  );
}
