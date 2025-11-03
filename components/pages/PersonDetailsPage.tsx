"use client";

import PageContainer from "@/components/atoms/PageContainer";
import PersonDetailsSection from "@/components/organisms/PersonDetailsSection";
import type { PersonDetailsPageProps } from "@/types/components";

export default function PersonDetailsPage({
  person,
  films,
}: PersonDetailsPageProps) {
  return (
    <PageContainer>
      <PersonDetailsSection person={person} films={films} />
    </PageContainer>
  );
}
