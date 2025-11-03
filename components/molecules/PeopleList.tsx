"use client";

import Text from "@/components/atoms/Text";
import StyledLink from "@/components/atoms/StyledLink";
import styled from "styled-components";
import type { PeopleListProps } from "@/types/components";
import React from "react";

const Separator = styled.span`
  color: var(--color-text-secondary);
`;

export default function PeopleList({ people }: PeopleListProps) {
  return (
    <>
      {people.length === 0 && (
        <Text color="secondary" align="center" italic>
          No people found
        </Text>
      )}

      {people.length > 0 && (
        <div>
          {people.map((person, index) => (
            <React.Fragment key={person.id}>
              <StyledLink href={`/people/${person.id}`}>
                {person.name}
              </StyledLink>
              {index < people.length - 1 && <Separator>, </Separator>}
            </React.Fragment>
          ))}
        </div>
      )}
    </>
  );
}
