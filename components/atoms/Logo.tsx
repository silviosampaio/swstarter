"use client";

import styled from "styled-components";
import Link from "next/link";
import type { LogoProps } from "@/types/components";

const StyledLogo = styled(Link)`
  font-family: var(--font-montserrat);
  font-size: 18px;
  font-weight: bold;
  line-height: normal;
  letter-spacing: normal;
  color: var(--color-primary);
`;

export default function Logo({ href }: LogoProps) {
  return <StyledLogo href={href}>SWStarter</StyledLogo>;
}
