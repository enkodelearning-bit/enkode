import { Box, Heading, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import { PrimaryCtaButton, SecondaryCtaButton } from "./CtaButtons";
import SurfaceCard from "./SurfaceCard";
import { BRAND_ACCENT } from "../lib/brand";

type ProgramCardProps = {
  image: string;
  title: string;
  badge?: string | null;
  eyebrow?: string | null;
  description?: string | null;
  meta?: string | null;
  learnMoreHref?: string | null;
  learnMoreLabel?: string;
  enrollHref: string;
  enrollLabel?: string;
};

export default function ProgramCard({
  image,
  title,
  badge,
  eyebrow,
  description,
  meta,
  learnMoreHref,
  learnMoreLabel = "Learn More",
  enrollHref,
  enrollLabel = "Enroll Now",
}: ProgramCardProps) {
  return (
    <SurfaceCard className="program-card" h="100%" overflow="hidden" hoverLift>
      <Box className="program-card-media">
        <Image src={image} alt={title} width={900} height={620} />
        {badge ? <Box className="program-card-badge">{badge}</Box> : null}
      </Box>

      <Box className="program-card-body">
        {eyebrow ? <Text className="program-card-eyebrow">{eyebrow}</Text> : null}

        <Heading size="md" className="program-card-title" mt={eyebrow ? 2 : 0}>
          {title}
        </Heading>

        {description ? (
          <Text fontSize="sm" color="gray.600" mt={2} flex="1">
            {description}
          </Text>
        ) : (
          <Box flex="1" />
        )}

        {meta ? (
          <Text fontSize="xs" color="gray.500" mt={description ? 3 : 2}>
            {meta}
          </Text>
        ) : null}

        <Stack direction={{ base: "column", sm: "row" }} gap={3} mt={4} align="stretch">
          {learnMoreHref ? (
            <SecondaryCtaButton asChild size="sm" flex={{ base: undefined, sm: "1 1 140px" }} w={{ base: "full", sm: "auto" }}>
              <NextLink href={learnMoreHref}>{learnMoreLabel}</NextLink>
            </SecondaryCtaButton>
          ) : (
            <SecondaryCtaButton
              size="sm"
              flex={{ base: undefined, sm: "1 1 140px" }}
              w={{ base: "full", sm: "auto" }}
              disabled
              _disabled={{ opacity: 0.5, cursor: "not-allowed" }}
            >
              {learnMoreLabel}
            </SecondaryCtaButton>
          )}

          <PrimaryCtaButton asChild size="sm" flex={{ base: undefined, sm: "1 1 140px" }} w={{ base: "full", sm: "auto" }}>
            <NextLink href={enrollHref}>{enrollLabel}</NextLink>
          </PrimaryCtaButton>
        </Stack>
      </Box>

      <style jsx>{`
        .program-card-media {
          position: relative;
          height: 200px;
          overflow: hidden;
          background: #f8fafc;
        }

        .program-card-media :global(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .program-card-badge {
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

        .program-card-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          height: calc(100% - 200px);
        }

        .program-card-eyebrow {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          font-weight: 700;
          color: ${BRAND_ACCENT};
        }

        .program-card-title {
          font-family: "Sora", sans-serif;
          font-weight: 700;
          color: #0f172a;
          line-height: 1.25;
        }
      `}</style>
    </SurfaceCard>
  );
}
