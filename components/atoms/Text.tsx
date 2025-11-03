"use client";

import styled from "styled-components";
import type { TextProps } from "@/types/components";

const StyledText = styled.div<{
  $variant: string;
  $color: string;
  $align?: string;
  $italic?: boolean;
}>`
  ${(props) => {
    switch (props.$variant) {
      case "h1":
        return `
          font-size: 2rem;
          font-weight: 700;
          line-height: 1.2;
        `;
      case "h2":
        return `
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 1.3;
        `;
      case "h3":
        return `
          font-size: 1rem;
          font-weight: 600;
          line-height: 1.4;
        `;
      case "h4":
        return `
          font-size: 1rem;
          font-weight: 600;
          line-height: 1.4;
        `;
      case "body":
        return `
          font-size: 1rem;
          font-weight: 400;
          line-height: 1.6;
        `;
      default:
        return "";
    }
  }}

  ${(props) => {
    switch (props.$color) {
      case "primary":
        return "color: var(--color-text-primary);";
      case "secondary":
        return "color: var(--color-text-secondary);";
      case "disabled":
        return "color: var(--color-disabled);";
      default:
        return "color: var(--color-text-primary);";
    }
  }}

  ${(props) => props.$align && `text-align: ${props.$align};`}
  ${(props) => props.$italic && `font-style: italic;`}
`;

export default function Text({
  children,
  variant = "body",
  color = "primary",
  align,
  italic = false,
  className,
}: TextProps) {
  return (
    <StyledText
      $variant={variant}
      $color={color}
      $align={align}
      $italic={italic}
      className={className}
    >
      {children}
    </StyledText>
  );
}
