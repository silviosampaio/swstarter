"use client";

import styled from "styled-components";
import type { ButtonProps } from "@/types/components";

const StyledButton = styled.button<{ $variant: string; $fullWidth: boolean }>`
  padding: 8px 24px;
  font-size: 1rem;
  font-weight: 600;
  border-radius: var(--radius-lg);
  transition: all 0.2s;
  cursor: pointer;
  font-family: var(--font-montserrat);
  white-space: nowrap;
  width: ${(props) => (props.$fullWidth ? "100%" : "fit-content")};

  ${(props) => {
    switch (props.$variant) {
      case "primary":
        return `
          background-color: var(--color-primary);
          color: white;
          border: none;
          
          &:hover:not(:disabled) {
            background-color: var(--color-primary-hover);
          }
        `;
      // no other variants for now
      default:
        return "";
    }
  }}

  &:disabled {
    background-color: var(--color-disabled);
    cursor: not-allowed;
    border: none;
    color: white;
  }
`;

export default function Button({
  children,
  onClick,
  disabled = false,
  variant = "primary",
  fullWidth = false,
  type = "button",
}: ButtonProps) {
  return (
    <StyledButton
      onClick={onClick}
      disabled={disabled}
      $variant={variant}
      $fullWidth={fullWidth}
      type={type}
    >
      {children}
    </StyledButton>
  );
}
