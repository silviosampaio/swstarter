"use client";

import styled from "styled-components";
import type { CardProps } from "@/types/components";

const StyledCard = styled.section<{
  $minHeight?: string;
  $maxHeight?: string;
  $maxWidth?: string;
}>`
  background: var(--color-card);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-card);
  border: solid 0.5px var(--color-border);
  padding: var(--spacing-lg);
  width: 100%;
  ${(props) => props.$minHeight && `min-height: ${props.$minHeight};`}
  ${(props) => props.$maxHeight && `max-height: ${props.$maxHeight};`}
  ${(props) => props.$maxWidth && `max-width: ${props.$maxWidth};`}
`;

export default function Card({ 
  children, 
  minHeight,
  maxHeight,
  maxWidth,
  className 
}: CardProps) {
  return (
    <StyledCard 
      $minHeight={minHeight}
      $maxHeight={maxHeight}
      $maxWidth={maxWidth}
      className={className}
    >
      {children}
    </StyledCard>
  );
}
