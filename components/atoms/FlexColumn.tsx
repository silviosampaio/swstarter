"use client";

import styled from "styled-components";

interface FlexColumnStyledProps {
  $gap?: "xs" | "sm" | "md" | "lg" | "xl";
  $centered?: boolean;
}

const StyledFlexColumn = styled.div<FlexColumnStyledProps>`
  display: flex;
  flex-direction: column;
  ${(props) => props.$gap && `gap: var(--spacing-${props.$gap});`}
  ${(props) =>
    props.$centered &&
    `
    text-align: center;
    height: 90%;
    justify-content: center;
    align-items: center;
  `}
`;

interface FlexColumnProps {
  children: React.ReactNode;
  gap?: "xs" | "sm" | "md" | "lg" | "xl";
  centered?: boolean;
  className?: string;
}

export default function FlexColumn({
  children,
  gap,
  centered = false,
  className,
}: FlexColumnProps) {
  return (
    <StyledFlexColumn $gap={gap} $centered={centered} className={className}>
      {children}
    </StyledFlexColumn>
  );
}
