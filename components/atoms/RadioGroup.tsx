"use client";

import styled from "styled-components";

const StyledRadioGroup = styled.div`
  display: flex;
  gap: var(--spacing-md);
`;

interface RadioGroupProps {
  children: React.ReactNode;
  className?: string;
}

export default function RadioGroup({ children, className }: RadioGroupProps) {
  return <StyledRadioGroup className={className}>{children}</StyledRadioGroup>;
}

