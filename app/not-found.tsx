"use client";

import styled from "styled-components";
import PageContainer from "@/components/atoms/PageContainer";
import FlexColumn from "@/components/atoms/FlexColumn";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import Spacer from "@/components/atoms/Spacer";
import { useRouter } from "next/navigation";

const ErrorCode = styled.h1`
  font-size: 6rem;
  font-weight: 700;
  color: var(--color-primary);
  margin: 0;
  line-height: 1;

  @media (max-width: 768px) {
    font-size: 4rem;
  }
`;

export default function NotFound() {
  const router = useRouter();

  const handleBackToSearch = () => {
    router.push("/");
  };
  return (
    <PageContainer>
      <FlexColumn centered>
        <ErrorCode>404</ErrorCode>
        <Spacer variant="md" />
        <Text variant="h2">Page Not Found</Text>
        <Spacer variant="lg" />
        <Text variant="body" color="secondary">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </Text>
        <Text variant="body" color="secondary">
          May the Force guide you back home.
        </Text>
        <Spacer variant="lg" />
        <Button onClick={handleBackToSearch}>BACK TO SEARCH</Button>
      </FlexColumn>
    </PageContainer>
  );
}
