import {
  Box,
  Container,
  Grid,
  Heading,
  HStack,
  Link,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import type { GetStaticProps } from "next";
import NextLink from "next/link";
import { FaCalendarAlt, FaClock, FaLaptopCode } from "react-icons/fa";
import { SecondaryCtaButton } from "../components/CtaButtons";
import SeoHead from "../components/SeoHead";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import SurfaceCard from "../components/SurfaceCard";
import {
  BRAND_ACCENT,
  BRAND_AMBER,
  BRAND_DARK,
  BRAND_MUTED,
  BRAND_PAPER,
  BRAND_TEXT,
  SECTION_ALT_BG,
} from "../lib/brand";
import { CONTAINER_PX, PAGE_SECTION_PAD, SECTION_PAD } from "../lib/design-system";
import type { SummerScheduleEntry, SummerScheduleMonth, SummerSchedulePreviewRow } from "../lib/programs";
import { toAbsoluteUrl } from "../lib/seo";

type SummerSchedulePageProps = {
  months: SummerScheduleMonth[];
  previewRows: SummerSchedulePreviewRow[];
};

export const getStaticProps: GetStaticProps<SummerSchedulePageProps> = async () => {
  const { getSummerScheduleContent } = await import("../lib/programs");
  const { months, previewRows } = await getSummerScheduleContent(2026);

  return {
    props: {
      months,
      previewRows,
    },
    revalidate: 60,
  };
};

function ScheduleAction({ entry }: { entry: SummerScheduleEntry }) {
  return (
    <SecondaryCtaButton
      asChild
      size="sm"
      bg="rgba(255,255,255,0.96)"
      color={BRAND_TEXT}
      borderColor="rgba(255, 122, 24, 0.18)"
      boxShadow="0 10px 20px rgba(15, 23, 42, 0.06)"
      _hover={{ bg: "white", color: BRAND_TEXT, borderColor: "rgba(255, 122, 24, 0.28)" }}
    >
      {entry.actionExternal ? (
        <Link href={entry.actionHref} target="_blank" rel="noopener noreferrer">
          {entry.actionLabel}
        </Link>
      ) : (
        <NextLink href={entry.actionHref}>{entry.actionLabel}</NextLink>
      )}
    </SecondaryCtaButton>
  );
}

function ScheduleRow({ entry }: { entry: SummerScheduleEntry }) {
  const isFree = entry.type === "Free";

  return (
    <Grid
      className="summer-row"
      templateColumns={{ base: "1fr", md: "88px minmax(0,1.15fr) minmax(0,0.95fr) auto" }}
      gap={{ base: 4, md: 5 }}
      px={{ base: 4, md: 5 }}
      py={{ base: 4, md: 4 }}
      border="1px solid"
      borderColor="rgba(255, 122, 24, 0.18)"
      borderRadius="20px"
      bg="rgba(255,255,255,0.98)"
      alignItems="center"
    >
      <Box
        className="summer-date-badge"
        w={{ base: "72px", md: "74px" }}
        px={3}
        py={3}
        borderRadius="18px"
        bg={isFree ? "rgba(91, 95, 239, 0.14)" : "rgba(34, 199, 169, 0.14)"}
        color={isFree ? BRAND_ACCENT : "#159D87"}
        textAlign="center"
      >
        <Text fontSize="0.68rem" fontWeight={800} letterSpacing="0.12em" textTransform="uppercase">
          {entry.badgeMonth}
        </Text>
        <Text mt={1} fontSize="1.7rem" lineHeight="1" fontWeight={800}>
          {entry.badgeDay}
        </Text>
      </Box>

      <Box minW={0}>
        <HStack gap={3} flexWrap="wrap" mb={2}>
          <Box
            className={`summer-type-pill ${isFree ? "is-free" : "is-cohort"}`}
            px={3}
            py={1}
            borderRadius="full"
            bg={isFree ? "rgba(91, 95, 239, 0.1)" : "rgba(34, 199, 169, 0.1)"}
            color={isFree ? BRAND_ACCENT : "#159D87"}
            fontSize="0.72rem"
            fontWeight={800}
            letterSpacing="0.12em"
            textTransform="uppercase"
          >
            {entry.type}
          </Box>
          <Text fontSize="0.82rem" fontWeight={700} color={BRAND_AMBER}>
            {entry.ages}
          </Text>
        </HStack>
        <Heading
          as="h3"
          fontSize={{ base: "lg", md: "xl" }}
          lineHeight="1.18"
          fontWeight={800}
          letterSpacing="-0.02em"
          color={BRAND_TEXT}
          fontFamily="'Sora', sans-serif"
        >
          {entry.title}
        </Heading>
      </Box>

      <Stack gap={2} minW={0}>
        <HStack gap={3} align="start">
          <Box as={FaCalendarAlt} color={BRAND_DARK} mt={1} flexShrink={0} />
          <Text color={BRAND_MUTED} fontSize="sm">
            {entry.dates}
          </Text>
        </HStack>
        <HStack gap={3} align="start">
          <Box as={FaClock} color={BRAND_DARK} mt={1} flexShrink={0} />
          <Text color={BRAND_MUTED} fontSize="sm">
            {entry.time}
          </Text>
        </HStack>
        <HStack gap={3} align="start">
          <Box as={FaLaptopCode} color={BRAND_DARK} mt={1} flexShrink={0} />
          <Text color={BRAND_MUTED} fontSize="sm">
            {entry.format}
          </Text>
        </HStack>
      </Stack>

      <Box justifySelf={{ base: "start", md: "end" }}>
        <ScheduleAction entry={entry} />
      </Box>
    </Grid>
  );
}

export default function SummerSchedule2026Page({ months, previewRows }: SummerSchedulePageProps) {
  const flatEntries = months.flatMap((month) => month.entries);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Summer Schedule 2026",
      description: "Browse Enkode's published Summer 2026 free sessions and cohort offerings.",
      url: toAbsoluteUrl("/summer-schedule-2026"),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: flatEntries.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: entry.title,
        url: toAbsoluteUrl(entry.actionHref.startsWith("/") ? entry.actionHref : "/summer-schedule-2026"),
      })),
    },
  ];

  return (
    <Box bg={BRAND_PAPER} minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif" id="top">
      <SeoHead
        title="Summer Schedule 2026 | Enkode"
        description="Browse Enkode's published Summer 2026 free sessions and cohort offerings in one schedule view."
        path="/summer-schedule-2026"
        structuredData={structuredData}
      />

      <SiteHeader />

      <Box bg={SECTION_ALT_BG} py={PAGE_SECTION_PAD} position="relative" overflow="hidden">
        <Box className="summer-hero-grid" position="absolute" inset={0} pointerEvents="none" opacity={0.55} />
        <Box className="summer-hero-orb orb-left" position="absolute" top={{ base: "-80px", md: "-120px" }} left={{ base: "-40px", md: "-20px" }} pointerEvents="none" />
        <Box className="summer-hero-orb orb-right" position="absolute" bottom={{ base: "-90px", md: "-120px" }} right={{ base: "-30px", md: "6%" }} pointerEvents="none" />

        <Container maxW="7xl" px={CONTAINER_PX} position="relative" zIndex={1}>
          <SurfaceCard className="summer-hero-shell" p={{ base: 5, md: 8 }} borderRadius="28px">
            <Grid
              templateColumns={{ base: "1fr", lg: "minmax(0, 1.05fr) minmax(340px, 0.95fr)" }}
              gap={{ base: 6, md: 8 }}
              alignItems="center"
            >
              <Stack gap={5} maxW={{ base: "none", lg: "3xl" }}>
                <Box
                  className="summer-label-pill"
                  display="inline-flex"
                  alignItems="center"
                  px={4}
                  py={2}
                  borderRadius="full"
                  bg="white"
                  border="1px solid"
                  borderColor="rgba(255, 122, 24, 0.16)"
                  width="fit-content"
                >
                  <Text fontSize="0.76rem" fontWeight={800} letterSpacing="0.16em" textTransform="uppercase" color={BRAND_ACCENT}>
                    Summer Schedule 2026
                  </Text>
                </Box>

                <Box>
                  <Heading
                    as="h1"
                    fontSize={{ base: "1.9rem", md: "2.55rem" }}
                    lineHeight="1.04"
                    fontWeight={800}
                    letterSpacing="-0.03em"
                    color={BRAND_TEXT}
                    fontFamily="'Sora', sans-serif"
                  >
                    Summer Schedule 2026
                  </Heading>
                  <Text mt={3} fontSize={{ base: "md", md: "lg" }} color={BRAND_MUTED} maxW="2xl">
                    Browse every published free session and cohort scheduled for summer 2026.
                  </Text>
                </Box>

                {months.length ? (
                  <SimpleGrid columns={{ base: 1, sm: 3 }} gap={3} pt={1}>
                    {months.map((month) => (
                      <Link
                        key={month.id}
                        as={NextLink}
                        href={`#${month.id}`}
                        className="summer-month-pill"
                        px={4}
                        py={3}
                        borderRadius="18px"
                        bg="white"
                        border="1px solid"
                        borderColor="rgba(255, 122, 24, 0.14)"
                        color={BRAND_TEXT}
                      >
                        <Text fontSize="0.72rem" fontWeight={800} letterSpacing="0.12em" textTransform="uppercase" color={BRAND_ACCENT}>
                          Jump to
                        </Text>
                        <Text mt={1} fontWeight={800}>
                          {month.label}
                        </Text>
                        <Text mt={1} fontSize="sm" color={BRAND_MUTED}>
                          {month.entries.length} {month.entries.length === 1 ? "offering" : "offerings"}
                        </Text>
                      </Link>
                    ))}
                  </SimpleGrid>
                ) : (
                  <SurfaceCard p={4} borderRadius="20px" bg="whiteAlpha.900">
                    <Text fontWeight={700} color={BRAND_TEXT}>
                      No summer offerings are published yet.
                    </Text>
                    <Text mt={1} fontSize="sm" color={BRAND_MUTED}>
                      As soon as you publish a free session or cohort with a summer 2026 date, it will appear here.
                    </Text>
                  </SurfaceCard>
                )}
              </Stack>

              <Box className="summer-visual-shell">
                <Box className="summer-visual-glow glow-a" />
                <Box className="summer-visual-glow glow-b" />
                <SurfaceCard className="summer-visual-card" p={{ base: 5, md: 6 }} borderRadius="26px">
                  <Text fontSize="0.74rem" fontWeight={800} letterSpacing="0.14em" textTransform="uppercase" color={BRAND_ACCENT}>
                    Schedule Preview
                  </Text>
                  <Text mt={2} fontSize={{ base: "lg", md: "xl" }} fontWeight={800} color={BRAND_TEXT}>
                    Upcoming published offerings at a glance
                  </Text>

                  {previewRows.length ? (
                    <Box className="summer-schedule-preview">
                      {previewRows.length >= 4 ? <Box className="summer-schedule-highlight" /> : null}
                      <Stack gap={3}>
                        {previewRows.map((item) => (
                          <Box key={item.id} className="summer-preview-row">
                            <Box className="summer-preview-day">{item.day}</Box>
                            <Box className="summer-preview-content">
                              <Text className="summer-preview-title">{item.title}</Text>
                              <Text className="summer-preview-meta">{item.meta}</Text>
                            </Box>
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  ) : (
                    <Box className="summer-empty-preview">
                      <Text fontWeight={800} color={BRAND_TEXT}>
                        Nothing scheduled yet
                      </Text>
                      <Text mt={2} color={BRAND_MUTED} fontSize="sm">
                        Published summer offerings will preview here automatically.
                      </Text>
                    </Box>
                  )}
                </SurfaceCard>
              </Box>
            </Grid>
          </SurfaceCard>
        </Container>
      </Box>

      {months.length ? (
        months.map((month, index) => (
          <Box key={month.id} id={month.id} py={SECTION_PAD} bg={index % 2 === 0 ? BRAND_PAPER : SECTION_ALT_BG}>
            <Container maxW="7xl" px={CONTAINER_PX}>
              <Stack gap={4} mb={6}>
                <HStack gap={3} flexWrap="wrap" justify="space-between">
                  <Box>
                    <Text fontSize="0.78rem" fontWeight={800} letterSpacing="0.16em" textTransform="uppercase" color={BRAND_ACCENT}>
                      {month.label}
                    </Text>
                    <Heading
                      as="h2"
                      mt={2}
                      fontSize={{ base: "1.6rem", md: "2rem" }}
                      fontWeight={800}
                      letterSpacing="-0.03em"
                      color={BRAND_TEXT}
                      fontFamily="'Sora', sans-serif"
                    >
                      {month.label}
                    </Heading>
                  </Box>
                  <Link as={NextLink} href="#top" fontWeight={700} color={BRAND_ACCENT} _hover={{ textDecoration: "none", color: BRAND_DARK }}>
                    Back to top
                  </Link>
                </HStack>
              </Stack>

              <SurfaceCard className="summer-board" p={{ base: 3, md: 4 }} borderRadius="22px">
                <Stack gap={3}>
                  {month.entries.map((entry) => (
                    <ScheduleRow key={entry.id} entry={entry} />
                  ))}
                </Stack>
              </SurfaceCard>
            </Container>
          </Box>
        ))
      ) : (
        <Box py={SECTION_PAD} bg={BRAND_PAPER}>
          <Container maxW="5xl" px={CONTAINER_PX}>
            <SurfaceCard className="summer-note-card" p={{ base: 6, md: 7 }} borderRadius="24px">
              <Stack gap={4} align={{ base: "stretch", md: "center" }} textAlign={{ base: "left", md: "center" }}>
                <Text fontSize="0.78rem" fontWeight={800} letterSpacing="0.16em" textTransform="uppercase" color={BRAND_ACCENT}>
                  Summer offerings
                </Text>
                <Heading as="h2" fontSize={{ base: "1.4rem", md: "1.8rem" }} fontWeight={800} color={BRAND_TEXT} fontFamily="'Sora', sans-serif">
                  Nothing is published for summer 2026 yet.
                </Heading>
                <Text color={BRAND_MUTED} maxW="2xl">
                  Once a free session or cohort is published with a summer 2026 start date, it will show up here automatically.
                </Text>
                <Box>
                  <SecondaryCtaButton asChild size="sm">
                    <NextLink href="/request-info">Request Info</NextLink>
                  </SecondaryCtaButton>
                </Box>
              </Stack>
            </SurfaceCard>
          </Container>
        </Box>
      )}

      <SiteFooter />

      <style jsx global>{`
        .summer-hero-grid {
          background-image:
            linear-gradient(90deg, rgba(15, 23, 42, 0.06) 1px, transparent 1px),
            linear-gradient(rgba(15, 23, 42, 0.06) 1px, transparent 1px);
          background-size: 42px 42px;
          animation: summerGridDrift 18s linear infinite;
        }

        .summer-hero-orb {
          width: 260px;
          height: 260px;
          border-radius: 999px;
          filter: blur(6px);
          opacity: 0.65;
          animation: summerOrbFloat 8s ease-in-out infinite;
        }

        .summer-hero-orb.orb-left {
          background: radial-gradient(circle at 35% 35%, rgba(34, 199, 169, 0.12), rgba(34, 199, 169, 0));
        }

        .summer-hero-orb.orb-right {
          background: radial-gradient(circle at 55% 45%, rgba(255, 122, 24, 0.1), rgba(255, 122, 24, 0));
          animation-delay: -3s;
        }

        .summer-hero-shell {
          position: relative;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(248, 250, 255, 0.95)),
            linear-gradient(120deg, rgba(91, 95, 239, 0.04), rgba(255, 122, 24, 0.03) 52%, rgba(34, 199, 169, 0.04));
          backdrop-filter: blur(8px);
          overflow: hidden;
          border: 1px solid rgba(255, 122, 24, 0.12);
          box-shadow: 0 28px 54px rgba(15, 23, 42, 0.08);
        }

        .summer-hero-shell::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.46) 42%, transparent 70%);
          transform: translateX(-120%);
          animation: summerSheen 9s ease-in-out infinite;
          pointer-events: none;
        }

        .summer-label-pill,
        .summer-month-pill,
        .summer-visual-card,
        .summer-note-card,
        .summer-board,
        .summer-row,
        .summer-date-badge {
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease, background-color 0.28s ease;
        }

        .summer-month-pill {
          text-decoration: none;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.04);
        }

        .summer-month-pill:hover {
          transform: translateY(-2px);
          border-color: rgba(255, 122, 24, 0.24) !important;
          text-decoration: none !important;
        }

        .summer-board {
          position: relative;
          border: 1px solid rgba(255, 122, 24, 0.12);
          box-shadow: 0 22px 44px rgba(15, 23, 42, 0.09);
          background:
            linear-gradient(180deg, rgba(255,255,255,0.99), rgba(248,250,255,0.96));
        }

        .summer-board::before {
          content: "";
          position: absolute;
          inset: 0 0 auto 0;
          height: 3px;
          background: linear-gradient(90deg, ${BRAND_ACCENT}, ${BRAND_AMBER});
        }

        .summer-visual-shell {
          position: relative;
        }

        .summer-visual-glow {
          position: absolute;
          border-radius: 999px;
          filter: blur(12px);
          opacity: 0.7;
          pointer-events: none;
          animation: summerVisualDrift 8s ease-in-out infinite;
        }

        .summer-visual-glow.glow-a {
          width: 120px;
          height: 120px;
          top: -12px;
          right: 8%;
          background: radial-gradient(circle, rgba(91, 95, 239, 0.14), rgba(91, 95, 239, 0));
        }

        .summer-visual-glow.glow-b {
          width: 140px;
          height: 140px;
          left: 0;
          bottom: -16px;
          background: radial-gradient(circle, rgba(34, 199, 169, 0.1), rgba(34, 199, 169, 0));
          animation-delay: -3s;
        }

        .summer-visual-card {
          position: relative;
          background:
            linear-gradient(180deg, rgba(255,255,255,0.99), rgba(248,250,255,0.94)),
            linear-gradient(135deg, rgba(91,95,239,0.04), rgba(34,199,169,0.04) 52%, rgba(255,122,24,0.03));
          overflow: hidden;
          border: 1px solid rgba(255, 122, 24, 0.12);
          box-shadow: 0 18px 36px rgba(15, 23, 42, 0.08);
        }

        .summer-schedule-preview {
          position: relative;
          margin-top: 22px;
        }

        .summer-schedule-highlight {
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          height: 72px;
          border-radius: 18px;
          background:
            linear-gradient(90deg, rgba(91, 95, 239, 0.08), rgba(255, 255, 255, 0.96) 42%, rgba(34, 199, 169, 0.06));
          border: 1px solid rgba(255, 122, 24, 0.1);
          box-shadow: 0 14px 26px rgba(15, 23, 42, 0.06);
          animation: summerScheduleHighlight 7.2s ease-in-out infinite;
          pointer-events: none;
        }

        .summer-schedule-highlight::after {
          content: "";
          position: absolute;
          top: 10px;
          bottom: 10px;
          width: 3px;
          border-radius: 999px;
          background: linear-gradient(180deg, ${BRAND_ACCENT}, ${BRAND_AMBER});
          left: 12px;
          box-shadow: 0 0 0 6px rgba(255, 122, 24, 0.08);
        }

        .summer-preview-row {
          position: relative;
          display: grid;
          grid-template-columns: 82px minmax(0, 1fr);
          gap: 14px;
          align-items: center;
          min-height: 72px;
          padding: 16px 16px 16px 18px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.84);
          border: 1px solid rgba(255, 122, 24, 0.12);
          backdrop-filter: blur(6px);
        }

        .summer-preview-day {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 42px;
          padding: 0 10px;
          border-radius: 14px;
          background: white;
          border: 1px solid rgba(255, 122, 24, 0.14);
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: ${BRAND_ACCENT};
          box-shadow: 0 8px 18px rgba(15, 23, 42, 0.05);
        }

        .summer-preview-content {
          min-width: 0;
        }

        .summer-preview-title {
          color: ${BRAND_TEXT};
          font-weight: 800;
          line-height: 1.2;
        }

        .summer-preview-meta {
          margin-top: 3px;
          color: ${BRAND_MUTED};
          font-size: 0.88rem;
          font-weight: 600;
        }

        .summer-empty-preview {
          margin-top: 22px;
          padding: 22px;
          border-radius: 20px;
          border: 1px solid rgba(255, 122, 24, 0.12);
          background: rgba(255, 255, 255, 0.84);
        }

        .summer-row {
          position: relative;
          background:
            radial-gradient(circle at 100% 0%, rgba(255, 122, 24, 0.06), transparent 28%),
            linear-gradient(135deg, rgba(248, 250, 255, 0.98), rgba(255, 255, 255, 0.99));
          animation: summerRowIn 0.55s ease both;
          box-shadow:
            0 16px 32px rgba(15, 23, 42, 0.08),
            inset 0 1px 0 rgba(255,255,255,0.72);
        }

        .summer-board .summer-row:nth-child(2) {
          animation-delay: 0.05s;
        }

        @media (max-width: 768px) {
          .summer-hero-shell {
            border-radius: 24px !important;
          }

          .summer-preview-row {
            grid-template-columns: 68px minmax(0, 1fr);
            gap: 10px;
            min-height: 64px;
            padding: 14px 14px 14px 16px;
          }

          .summer-preview-day {
            min-height: 38px;
            font-size: 0.68rem;
          }

          .summer-schedule-highlight {
            height: 64px;
          }
        }

        .summer-board .summer-row:nth-child(3) {
          animation-delay: 0.1s;
        }

        .summer-board .summer-row:nth-child(4) {
          animation-delay: 0.15s;
        }

        .summer-row:hover {
          transform: translateY(-2px);
          border-color: rgba(255, 122, 24, 0.28) !important;
          box-shadow:
            0 20px 36px rgba(15, 23, 42, 0.10),
            0 0 0 1px rgba(255, 122, 24, 0.06);
          background:
            radial-gradient(circle at 100% 0%, rgba(255, 122, 24, 0.08), transparent 32%),
            linear-gradient(135deg, rgba(246, 248, 255, 1), rgba(255, 255, 255, 1));
        }

        .summer-row:hover .summer-date-badge {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.12);
        }

        .summer-date-badge {
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.4),
            0 10px 22px rgba(15,23,42,0.08);
          animation: summerBadgeFloat 6s ease-in-out infinite;
        }

        .summer-board .summer-row:nth-child(2) .summer-date-badge {
          animation-delay: -1.2s;
        }

        .summer-board .summer-row:nth-child(3) .summer-date-badge {
          animation-delay: -2.4s;
        }

        .summer-board .summer-row:nth-child(4) .summer-date-badge {
          animation-delay: -3.6s;
        }

        .summer-type-pill.is-free {
          box-shadow: inset 0 0 0 1px rgba(91, 95, 239, 0.18);
        }

        .summer-type-pill.is-cohort {
          box-shadow: inset 0 0 0 1px rgba(34, 199, 169, 0.18);
        }

        .summer-note-card {
          background:
            linear-gradient(180deg, rgba(255,255,255,1), rgba(248,250,255,0.96));
        }

        @keyframes summerOrbFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, 14px, 0); }
        }

        @keyframes summerVisualDrift {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, 10px, 0); }
        }

        @keyframes summerBadgeFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        @keyframes summerScheduleHighlight {
          0%, 12% { transform: translateY(0); opacity: 0.95; }
          28% { transform: translateY(84px); opacity: 1; }
          52% { transform: translateY(168px); opacity: 1; }
          76% { transform: translateY(252px); opacity: 1; }
          92%, 100% { transform: translateY(252px); opacity: 0.92; }
        }

        @keyframes summerRowIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes summerSheen {
          0%, 75%, 100% { transform: translateX(-120%); }
          18%, 55% { transform: translateX(120%); }
        }

        @keyframes summerGridDrift {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(42px, 42px, 0); }
        }

        @media (max-width: 767px) {
          .summer-hero-grid {
            background-size: 32px 32px;
          }

          .summer-hero-orb {
            width: 170px;
            height: 170px;
          }

          .summer-hero-shell::after {
            animation-duration: 12s;
          }

          .summer-preview-row {
            grid-template-columns: 1fr;
            gap: 10px;
            min-height: 86px;
          }

          .summer-preview-day {
            width: fit-content;
          }

          .summer-schedule-highlight {
            height: 86px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .summer-hero-grid,
          .summer-hero-orb,
          .summer-hero-shell::after,
          .summer-visual-glow,
          .summer-schedule-highlight,
          .summer-row,
          .summer-date-badge {
            animation: none !important;
          }
        }
      `}</style>
    </Box>
  );
}
