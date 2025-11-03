"use client";

import styled from "styled-components";
import type { InputProps } from "@/types/components";

const StyledInput = styled.input`
  width: 100%;
  padding: 7px 16px;
  border: 0.5px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 16px;
  font-family: var(--font-montserrat);
  font-weight: bold;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #383838;
    color: #383838;
  }

  &::placeholder {
    color: var(--color-border);
  }

  &:disabled {
    background-color: var(--color-background);
    cursor: not-allowed;
  }
`;

export default function Input({
  value,
  onChange,
  placeholder = "e.g Chewbacca, Yoda, Boba Fett",
  type = "text",
  disabled = false,
}: InputProps) {
  return (
    <StyledInput
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
    />
  );
}
