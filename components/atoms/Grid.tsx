"use client";

import styled from "styled-components";

interface GridStyledProps {
  $variant?: "equal" | "sidebar";
}

const StyledGrid = styled.div<GridStyledProps>`
  display: grid;
  grid-template-columns: ${(props) =>
    props.$variant === "sidebar" ? "1fr 2fr" : "1fr 1fr"};
  gap: var(--spacing-lg);
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

interface GridProps {
  children: React.ReactNode;
  variant?: "equal" | "sidebar";
  className?: string;
}

export default function Grid({
  children,
  variant = "equal",
  className,
}: GridProps) {
  return (
    <StyledGrid $variant={variant} className={className}>
      {children}
    </StyledGrid>
  );
}

