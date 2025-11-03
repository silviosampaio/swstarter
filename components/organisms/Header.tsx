"use client";

import styled from "styled-components";
import Logo from "@/components/atoms/Logo";

const StyledHeader = styled.header`
  width: 100%;
  margin: 0 auto;
  padding: var(--spacing-sm);
  box-shadow: 0 2px 0 0 var(--color-gray-light);
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export default function Header() {
  return (
    <StyledHeader>
      <Logo href="/" />
    </StyledHeader>
  );
}
