"use client";

import Card from "@/components/atoms/Card";
import FlexColumn from "@/components/atoms/FlexColumn";
import Text from "@/components/atoms/Text";
import ResultItem from "@/components/molecules/ResultItem";
import type { ResultsListProps } from "@/types/components";
import Divider from "../atoms/Divider";

export default function ResultsList({
  results,
  isLoading,
  hasSearched,
  searchType,
}: ResultsListProps) {
  return (
    <Card minHeight="450px">
      <Text variant="h2">Results</Text>
      <Divider />

      {isLoading && (
        <FlexColumn centered>
          <Text color="disabled" variant="h3">
            Searching...
          </Text>
        </FlexColumn>
      )}

      {!isLoading && results.length > 0 && (
        <FlexColumn>
          {results.map((result) => (
            <ResultItem
              key={result.uid}
              name={searchType === "people" ? result.name! : result.title!}
              href={`/${searchType === "people" ? "people" : "movies"}/${
                result.uid
              }`}
            />
          ))}
        </FlexColumn>
      )}

      {!isLoading && results.length === 0 && hasSearched && (
        <FlexColumn centered>
          <Text color="secondary">No results found</Text>
        </FlexColumn>
      )}

      {!isLoading && results.length === 0 && !hasSearched && (
        <FlexColumn centered>
          <Text color="disabled" variant="h3">
            There are zero matches.
          </Text>
          <Text color="disabled" variant="h3">
            Use the form to search for People or Movies.
          </Text>
        </FlexColumn>
      )}
    </Card>
  );
}
