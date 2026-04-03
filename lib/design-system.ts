import { BRAND_ACCENT, BRAND_MUTED, BRAND_TEXT } from "./brand";

export const CONTAINER_PX = { base: 5, md: 8 } as const;
export const SECTION_PAD = { base: 11, md: 16 } as const;
export const PAGE_HERO_PAD = { base: 9, md: 14 } as const;
export const PAGE_SECTION_PAD = { base: 11, md: 16 } as const;
export const SECTION_GRID_GAP = { base: 5, md: 7 } as const;
export const CARD_GRID_GAP = { base: 5, md: 6 } as const;

export const SURFACE_BORDER_COLOR = "rgba(15, 23, 42, 0.1)";
export const SURFACE_BORDER_COLOR_SOFT = "blackAlpha.100";
export const SURFACE_RADIUS = "18px";
export const SURFACE_RADIUS_LG = "24px";
export const SURFACE_SHADOW = "0 12px 24px rgba(15, 23, 42, 0.08)";
export const SURFACE_SHADOW_HOVER = "0 18px 32px rgba(15, 23, 42, 0.14)";
export const SURFACE_PANEL_PADDING = { base: 5, md: 6 } as const;

export const EYEBROW_BADGE_PROPS = {
  bg: BRAND_ACCENT,
  color: "white",
  px: 3,
  py: 1,
  borderRadius: "full",
  fontWeight: 700,
} as const;

export const PAGE_TITLE_PROPS = {
  fontSize: { base: "2rem", md: "2.55rem" },
  fontFamily: "'Sora', sans-serif",
  fontWeight: 800,
  color: BRAND_TEXT,
  letterSpacing: "-0.01em",
  lineHeight: 1.06,
} as const;

export const SECTION_TITLE_PROPS = {
  fontSize: { base: "1.45rem", md: "1.9rem" },
  fontFamily: "'Sora', sans-serif",
  fontWeight: 800,
  color: BRAND_TEXT,
  letterSpacing: "-0.01em",
  lineHeight: 1.1,
} as const;

export const SECTION_ACCENT_PROPS = {
  fontStyle: "italic",
  fontWeight: 600,
  color: BRAND_ACCENT,
} as const;

export const PAGE_DESCRIPTION_PROPS = {
  color: BRAND_MUTED,
  fontSize: { base: "1rem", md: "1.08rem" },
  lineHeight: 1.8,
} as const;

export const SECTION_DESCRIPTION_PROPS = {
  color: BRAND_MUTED,
  fontSize: { base: "0.98rem", md: "1.02rem" },
  lineHeight: 1.8,
} as const;
