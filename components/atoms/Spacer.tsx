"use client";

import styled from "styled-components";

const StyledSpacer = styled.div<{ $variant: string }>`
  height: 100%;

  ${(props) => props.$variant === "sm" && `height: var(--spacing-sm);`}
  ${(props) => props.$variant === "md" && `height: var(--spacing-md);`}
  ${(props) => props.$variant === "lg" && `height: var(--spacing-lg);`}
  ${(props) => props.$variant === "xl" && `height: var(--spacing-xl);`}
`;

interface SpacerProps {
  className?: string;
  variant?: "sm" | "md" | "lg" | "xl";
}

export default function Spacer({ className, variant = "sm" }: SpacerProps) {
  return <StyledSpacer className={className} $variant={variant} />;
}
