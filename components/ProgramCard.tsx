import { Box, Heading, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import { PrimaryCtaButton, SecondaryCtaButton } from "./CtaButtons";
import {
  BRAND_ACCENT,
  BRAND_ACCENT_SOFT,
  BRAND_MUTED,
  BRAND_TEAL,
  BRAND_TEXT,
} from "../lib/brand";

type ProgramCardAction = {
  href: string;
  label: string;
  external?: boolean;
};

type ProgramCardProps = {
  image: string;
  title: string;
  programType: "free" | "cohort";
  eyebrow?: string | null;
  description?: string | null;
  metaLine?: string | null;
  secondaryAction?: ProgramCardAction | null;
  primaryAction?: ProgramCardAction | null;
};

function ActionButton({
  action,
  variant,
}: {
  action: ProgramCardAction | null | undefined;
  variant: "primary" | "secondary";
}) {
  const ButtonComponent = variant === "primary" ? PrimaryCtaButton : SecondaryCtaButton;
  const label = action?.label || (variant === "primary" ? "Enroll Now" : "Learn More");

  if (!action) {
    return (
      <ButtonComponent
        size="sm"
        disabled
        flex={{ base: undefined, sm: "1 1 140px" }}
        w={{ base: "full", sm: "auto" }}
        _disabled={{ opacity: 0.5, cursor: "not-allowed" }}
      >
        {label}
      </ButtonComponent>
    );
  }

  if (action.external) {
    return (
      <ButtonComponent asChild size="sm" flex={{ base: undefined, sm: "1 1 140px" }} w={{ base: "full", sm: "auto" }}>
        <a href={action.href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      </ButtonComponent>
    );
  }

  return (
    <ButtonComponent asChild size="sm" flex={{ base: undefined, sm: "1 1 140px" }} w={{ base: "full", sm: "auto" }}>
      <NextLink href={action.href}>{label}</NextLink>
    </ButtonComponent>
  );
}

export default function ProgramCard({
  image,
  title,
  programType,
  eyebrow,
  description,
  metaLine,
  secondaryAction,
  primaryAction,
}: ProgramCardProps) {
  const badgeLabel = programType === "free" ? "Free" : "Cohort";

  return (
    <Box className={`program-card ${programType === "free" ? "is-free" : "is-cohort"}`}>
      <Box className="program-card-media">
        <Image src={image} alt={title} width={900} height={700} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        <Box
          className={`program-card-badge ${programType === "free" ? "is-free" : "is-cohort"}`}
        >
          {badgeLabel}
        </Box>
      </Box>
      <Box className="program-card-panel">
        {eyebrow ? (
          <Text className="program-card-eyebrow">{eyebrow}</Text>
        ) : null}
        <Heading fontSize={{ base: "1.08rem", md: "1.18rem" }} fontFamily="'Sora', sans-serif" mt={eyebrow ? 1.5 : 0} lineHeight="1.32">
          {title}
        </Heading>
        {description ? (
          <Text fontSize="0.86rem" color={BRAND_MUTED} mt={2.5} lineHeight="1.65" className="program-card-description">
            {description}
          </Text>
        ) : null}
        {metaLine ? (
          <Text fontSize="0.78rem" color={BRAND_MUTED} mt={description ? 4 : 2.5} lineHeight="1.6">
            {metaLine}
          </Text>
        ) : null}
        <Stack direction={{ base: "column", sm: "row" }} gap={3} className="program-card-actions" align="stretch">
          <ActionButton action={secondaryAction} variant="secondary" />
          <ActionButton action={primaryAction} variant="primary" />
        </Stack>
      </Box>

      <style jsx global>{`
        .program-card {
          background: white;
          border-radius: 14px;
          border: 1px solid rgba(255, 122, 24, 0.28);
          box-shadow:
            0 18px 36px rgba(15, 23, 42, 0.08),
            0 0 0 1px rgba(255, 122, 24, 0.06);
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .program-card-media {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .program-card-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 6px 12px;
          border-radius: 10px;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .program-card-badge.is-free {
          background: ${BRAND_ACCENT_SOFT};
          color: ${BRAND_ACCENT};
        }

        .program-card-badge.is-cohort {
          background: rgba(34, 199, 169, 0.12);
          color: ${BRAND_TEAL};
        }

        .program-card-panel {
          min-height: 224px;
          padding: 16px 18px 18px;
          background: white;
          display: flex;
          flex-direction: column;
        }

        .program-card-eyebrow {
          font-size: 0.72rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 700;
          color: ${BRAND_ACCENT};
          font-family: "Sora", sans-serif;
        }

        .program-card h2,
        .program-card h3 {
          color: ${BRAND_TEXT};
        }

        .program-card-description {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .program-card-actions {
          align-items: stretch;
          margin-top: 14px;
        }

        @media (min-width: 768px) {
          .program-card-media {
            height: 220px;
          }

          .program-card:hover,
          .program-card:focus-within {
            transform: translateY(-8px);
            border-color: rgba(255, 122, 24, 0.44);
            box-shadow:
              0 26px 44px rgba(15, 23, 42, 0.14),
              0 0 0 1px rgba(255, 122, 24, 0.1);
          }

          .program-card-panel {
            transform: translateY(20px);
            transition: transform 0.34s ease;
          }

          .program-card:hover .program-card-panel,
          .program-card:focus-within .program-card-panel {
            transform: translateY(0);
          }

          .program-card-actions {
            max-height: 0;
            margin-top: 0;
            opacity: 0;
            overflow: hidden;
            transition: max-height 0.32s ease, opacity 0.22s ease, margin-top 0.32s ease;
          }

          .program-card:hover .program-card-actions,
          .program-card:focus-within .program-card-actions {
            max-height: 140px;
            margin-top: 14px;
            opacity: 1;
          }
        }
      `}</style>
    </Box>
  );
}
