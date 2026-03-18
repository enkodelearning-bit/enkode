import { BRAND_ACCENT, BRAND_TEAL } from "./brand";

export const CONTAINER_PX = { base: 5, md: 8 } as const;
export const SECTION_PAD = { base: 12, md: 18 } as const;
export const PAGE_HERO_PAD = { base: 10, md: 16 } as const;
export const PAGE_SECTION_PAD = { base: 12, md: 18 } as const;
export const SECTION_GRID_GAP = { base: 6, md: 8 } as const;
export const CARD_GRID_GAP = { base: 5, md: 5 } as const;

export const SURFACE_BORDER_COLOR = "rgba(15, 23, 42, 0.1)";
export const SURFACE_BORDER_COLOR_SOFT = "blackAlpha.100";
export const SURFACE_RADIUS = "18px";
export const SURFACE_RADIUS_LG = "24px";
export const SURFACE_SHADOW = "0 12px 24px rgba(15, 23, 42, 0.08)";
export const SURFACE_SHADOW_HOVER = "0 18px 32px rgba(15, 23, 42, 0.14)";
export const SURFACE_PANEL_PADDING = { base: 5, md: 6 } as const;

export const EYEBROW_BADGE_PROPS = {
  bg: BRAND_TEAL,
  color: "white",
  px: 3,
  py: 1,
  borderRadius: "full",
  fontWeight: 700,
} as const;

export const PAGE_TITLE_PROPS = {
  size: "2xl",
  fontFamily: "'Sora', sans-serif",
  fontWeight: 800,
  color: "#0f172a",
  letterSpacing: "-0.01em",
} as const;

export const SECTION_TITLE_PROPS = {
  size: "lg",
  fontFamily: "'Sora', sans-serif",
  fontWeight: 800,
  color: "#0f172a",
  letterSpacing: "-0.01em",
} as const;

export const SECTION_ACCENT_PROPS = {
  fontStyle: "italic",
  fontWeight: 600,
  color: BRAND_ACCENT,
} as const;
