"use client";

import PageContainer from "@/components/atoms/PageContainer";
import MovieDetailsSection from "@/components/organisms/MovieDetailsSection";
import type { MovieDetailsPageProps } from "@/types/components";

export default function MovieDetailsPage({
  film,
  people,
}: MovieDetailsPageProps) {
  return (
    <PageContainer>
      <MovieDetailsSection film={film} people={people} />
    </PageContainer>
  );
}
