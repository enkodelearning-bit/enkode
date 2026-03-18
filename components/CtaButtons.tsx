import { Button, type ButtonProps } from "@chakra-ui/react";
import { BRAND_ACCENT, BRAND_ACCENT_HOVER, BRAND_AMBER, BRAND_AMBER_HOVER, BRAND_TEAL } from "../lib/brand";

const baseButtonStyles = {
  borderRadius: "xl",
  fontWeight: 700,
  transition: "transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease",
} as const;

export function PrimaryCtaButton(props: ButtonProps) {
  return (
    <Button
      {...baseButtonStyles}
      bg={BRAND_AMBER}
      color="black"
      _hover={{ bg: BRAND_AMBER_HOVER, transform: "translateY(-1px)" }}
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
      _hover={{ bg: "blue.50", borderColor: BRAND_ACCENT_HOVER }}
      {...props}
    />
  );
}

export function AccentCtaButton(props: ButtonProps) {
  return (
    <Button
      {...baseButtonStyles}
      bg={BRAND_TEAL}
      color="white"
      _hover={{ bg: "#085965", transform: "translateY(-1px)" }}
      {...props}
    />
  );
}

export function HeaderPrimaryButton(props: ButtonProps) {
  return (
    <Button
      {...baseButtonStyles}
      size="sm"
      bg="white"
      color="#1F2A37"
      _hover={{ transform: "translateY(-1px)", bg: "#F2F5F9" }}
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
      borderColor="white"
      color="white"
      _hover={{ bg: "whiteAlpha.200" }}
      {...props}
    />
  );
}
