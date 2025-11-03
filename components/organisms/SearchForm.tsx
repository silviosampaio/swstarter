"use client";

import FlexColumn from "@/components/atoms/FlexColumn";
import RadioGroup from "@/components/atoms/RadioGroup";
import Input from "@/components/atoms/Input";
import Button from "@/components/atoms/Button";
import Radio from "@/components/atoms/Radio";
import Text from "@/components/atoms/Text";
import Card from "@/components/atoms/Card";

import type { SearchFormProps } from "@/types/components";
import { useMemo } from "react";

export default function SearchForm({
  searchType,
  searchQuery,
  onTypeChange,
  onQueryChange,
  onSearch,
  isLoading,
}: SearchFormProps) {
  const placeholder = useMemo(() => {
    return searchType === "movies"
      ? "e.g. A New Hope, Empire Strikes Back, Return of the Jedi"
      : "e.g. Chewbacca, Yoda, Boba Fett";
  }, [searchType]);

  return (
    <Card maxHeight="235px">
      <FlexColumn gap="sm">
        <Text variant="h4">What are you searching for?</Text>

        <RadioGroup>
          <Radio
            name="searchType"
            value="people"
            checked={searchType === "people"}
            onChange={() => onTypeChange("people")}
            label="People"
          />
          <Radio
            name="searchType"
            value="movies"
            checked={searchType === "movies"}
            onChange={() => onTypeChange("movies")}
            label="Movies"
          />
        </RadioGroup>

        <Input
          value={searchQuery}
          onChange={onQueryChange}
          placeholder={placeholder}
        />

        <Button
          onClick={onSearch}
          disabled={searchQuery.length < 2 || isLoading}
          fullWidth
        >
          {isLoading ? "SEARCHING..." : "SEARCH"}
        </Button>
      </FlexColumn>
    </Card>
  );
}
