"use client";

import FlexContainer from "@/components/atoms/FlexContainer";
import Text from "@/components/atoms/Text";
import StyledLink from "@/components/atoms/StyledLink";
import type { FilmsListProps } from "@/types/components";

export default function FilmsList({ films }: FilmsListProps) {
  return (
    <>
      {films.length === 0 && (
        <Text color="secondary" align="center" italic>
          No movies found
        </Text>
      )}

      {films.length > 0 && (
        <FlexContainer direction="column">
          {films.map((film) => (
            <StyledLink key={film.id} href={`/movies/${film.id}`}>
              {film.title}
            </StyledLink>
          ))}
        </FlexContainer>
      )}
    </>
  );
}
