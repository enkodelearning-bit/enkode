import { Box, type BoxProps } from "@chakra-ui/react";
import { BRAND_SURFACE } from "../lib/brand";
import {
  SURFACE_RADIUS,
  SURFACE_SHADOW,
  SURFACE_SHADOW_HOVER,
} from "../lib/design-system";

type SurfaceCardProps = BoxProps & {
  hoverLift?: boolean;
};

export default function SurfaceCard({ hoverLift = false, _hover, ...props }: SurfaceCardProps) {
  const hoverStyles = hoverLift
    ? {
        transform: "translateY(-4px)",
        boxShadow: SURFACE_SHADOW_HOVER,
        ...(_hover || {}),
      }
    : _hover;

  return (
    <Box
      bg={BRAND_SURFACE}
      border="1px solid"
      borderColor="rgba(255, 122, 24, 0.22)"
      borderRadius={SURFACE_RADIUS}
      boxShadow={SURFACE_SHADOW}
      transition={hoverLift ? "transform 0.25s ease, box-shadow 0.25s ease" : undefined}
      _hover={hoverStyles}
      {...props}
    />
  );
}
