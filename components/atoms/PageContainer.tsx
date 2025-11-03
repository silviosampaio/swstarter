"use client";

import styled from "styled-components";

const StyledPageContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  padding: var(--spacing-lg);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageContainer({
  children,
  className,
}: PageContainerProps) {
  return (
    <StyledPageContainer className={className}>{children}</StyledPageContainer>
  );
}
