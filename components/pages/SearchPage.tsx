"use client";

import { useState, useEffect, useCallback } from "react";
import PageContainer from "@/components/atoms/PageContainer";
import Grid from "@/components/atoms/Grid";
import SearchForm from "@/components/organisms/SearchForm";
import ResultsList from "@/components/organisms/ResultsList";
import { useDebounce } from "@/hooks/useDebounce";
import { searchByType } from "@/lib/services/search";
import type { SearchType, SearchResult } from "@/types/components";

export default function SearchPage() {
  const [searchType, setSearchType] = useState<SearchType>("people");
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const performSearch = useCallback(
    async (query: string) => {
      if (query.length < 2) {
        setResults([]);
        setHasSearched(false);
        return;
      }

      setIsLoading(true);
      setHasSearched(true);

      const searchResults = await searchByType(query, searchType);
      setResults(searchResults);
      setIsLoading(false);
    },
    [searchType]
  );

  useEffect(() => {
    performSearch(debouncedSearchQuery);
  }, [debouncedSearchQuery, performSearch]);

  const handleTypeChange = (type: SearchType) => {
    setSearchType(type);
    setResults([]);
    setHasSearched(false);
  };

  return (
    <PageContainer>
      <Grid variant="sidebar">
        <SearchForm
          searchType={searchType}
          searchQuery={searchQuery}
          onTypeChange={handleTypeChange}
          onQueryChange={setSearchQuery}
          onSearch={() => performSearch(searchQuery)}
          isLoading={isLoading}
        />

        <ResultsList
          results={results}
          isLoading={isLoading}
          hasSearched={hasSearched}
          searchType={searchType}
        />
      </Grid>
    </PageContainer>
  );
}
