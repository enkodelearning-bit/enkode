import { Badge, type BadgeProps } from "@chakra-ui/react";
import { EYEBROW_BADGE_PROPS } from "../lib/design-system";

export default function EyebrowBadge(props: BadgeProps) {
  return <Badge {...EYEBROW_BADGE_PROPS} {...props} />;
}
