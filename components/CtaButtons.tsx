import { Button, type ButtonProps } from "@chakra-ui/react";
import {
  BRAND_ACCENT,
  BRAND_ACCENT_HOVER,
  BRAND_ACCENT_SOFT,
  BRAND_DARK,
  BRAND_PAPER,
  BRAND_TEXT,
} from "../lib/brand";

const baseButtonStyles = {
  borderRadius: "xl",
  fontWeight: 700,
  transition: "transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease",
} as const;

export function PrimaryCtaButton(props: ButtonProps) {
  return (
    <Button
      {...baseButtonStyles}
      bg={BRAND_ACCENT}
      color="white"
      boxShadow="0 10px 22px rgba(91, 95, 239, 0.24)"
      _hover={{ bg: BRAND_ACCENT_HOVER, transform: "translateY(-1px)" }}
      {...props}
    />
  );
}

export function SecondaryCtaButton(props: ButtonProps) {
  return (
    <Button
      {...baseButtonStyles}
      variant="outline"
      borderColor={BRAND_ACCENT}
      color={BRAND_ACCENT}
      _hover={{ bg: BRAND_ACCENT_SOFT, borderColor: BRAND_ACCENT_HOVER }}
      {...props}
    />
  );
}

export function AccentCtaButton(props: ButtonProps) {
  return (
    <Button
      {...baseButtonStyles}
      bg={BRAND_DARK}
      color="white"
      _hover={{ bg: BRAND_TEXT, transform: "translateY(-1px)" }}
      {...props}
    />
  );
}

export function HeaderPrimaryButton(props: ButtonProps) {
  return (
    <Button
      {...baseButtonStyles}
      size="sm"
      bg={BRAND_ACCENT}
      color="white"
      borderRadius="full"
      boxShadow="0 12px 24px rgba(91, 95, 239, 0.24)"
      _hover={{ transform: "translateY(-1px)", bg: BRAND_ACCENT_HOVER }}
      {...props}
    />
  );
}

export function HeaderSecondaryButton(props: ButtonProps) {
  return (
    <Button
      {...baseButtonStyles}
      size="sm"
      variant="outline"
      borderRadius="full"
      borderColor="rgba(29, 58, 69, 0.14)"
      color={BRAND_TEXT}
      bg="rgba(255,255,255,0.78)"
      _hover={{ bg: BRAND_PAPER, color: BRAND_TEXT, borderColor: "rgba(29, 58, 69, 0.22)" }}
      {...props}
    />
  );
}
