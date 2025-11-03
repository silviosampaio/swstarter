"use client";

import styled from "styled-components";
import Link from "next/link";

const StyledLink = styled(Link)`
  color: var(--color-link);
  text-decoration: none;
  font-size: 1rem;
  transition: opacity 0.2s;
  font-family: var(--font-montserrat);

  &:hover {
    opacity: 0.8;
    text-decoration: underline;
  }
`;

interface StyledLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function StyledLinkComponent({
  href,
  children,
  className,
}: StyledLinkProps) {
  return (
    <StyledLink href={href} className={className}>
      {children}
    </StyledLink>
  );
}
