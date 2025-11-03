"use client";

import styled from "styled-components";

const StyledDivider = styled.hr`
  opacity: 0.5;
  margin: var(--spacing-sm) 0;
`;

export default function Divider() {
  return <StyledDivider />;
}
