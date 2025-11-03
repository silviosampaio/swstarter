"use client";

import styled from "styled-components";
import type { ResultItemProps } from "@/types/components";
import Text from "../atoms/Text";
import Button from "../atoms/Button";
import { useRouter } from "next/navigation";

const Item = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--spacing-sm);
  padding-bottom: var(--spacing-sm);
  border-bottom: 1px solid var(--color-border);

  &:last-child {
    border-bottom: none;
  }
`;

export default function ResultItem({ name, href }: ResultItemProps) {
  const router = useRouter();

  const handleSeeDetails = () => {
    router.push(href);
  };

  return (
    <Item>
      <Text variant="h2">{name}</Text>
      <Button onClick={handleSeeDetails}>SEE DETAILS</Button>
    </Item>
  );
}
