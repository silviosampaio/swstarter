"use client";

import styled from "styled-components";
import type { RadioProps } from "@/types/components";

const RadioLabel = styled.label`
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  color: var(--color-text-primary);
  font-family: var(--font-montserrat);

  input {
    cursor: pointer;
    width: 18px;
    height: 18px;
  }
`;

export default function Radio({
  name,
  value,
  checked,
  onChange,
  label,
}: RadioProps) {
  return (
    <RadioLabel>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={(e) => onChange(e.target.value)}
      />
      {label}
    </RadioLabel>
  );
}
