"use client";

import styled from "styled-components";

interface FlexContainerStyledProps {
  $direction?: "row" | "column";
  $gap?: "xs" | "sm" | "md" | "lg" | "xl";
  $align?: string;
  $justify?: string;
}

const StyledFlexContainer = styled.div<FlexContainerStyledProps>`
  display: flex;
  flex-direction: ${(props) => props.$direction || "row"};
  ${(props) => props.$gap && `gap: var(--spacing-${props.$gap});`}
  ${(props) => props.$align && `align-items: ${props.$align};`}
  ${(props) => props.$justify && `justify-content: ${props.$justify};`}
`;

interface FlexContainerProps {
  children: React.ReactNode;
  direction?: "row" | "column";
  gap?: "xs" | "sm" | "md" | "lg" | "xl";
  align?: string;
  justify?: string;
  className?: string;
}

export default function FlexContainer({
  children,
  direction = "row",
  gap,
  align,
  justify,
  className,
}: FlexContainerProps) {
  return (
    <StyledFlexContainer
      $direction={direction}
      $gap={gap}
      $align={align}
      $justify={justify}
      className={className}
    >
      {children}
    </StyledFlexContainer>
  );
}

