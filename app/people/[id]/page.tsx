import { Suspense } from "react";
import { getPersonWithFilms } from "@/lib/services/person";
import PersonDetailsPage from "@/components/pages/PersonDetailsPage";
import LoadingSkeleton from "@/components/templates/LoadingSkeleton";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { createMetadata } from "@/lib/metadata/helpers";

export const revalidate = 86400;

interface PageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  try {
    const { person } = await getPersonWithFilms(params.id);
    const description = `${person.name} - Height: ${person.height}cm, Gender: ${person.gender}, Birth Year: ${person.birth_year}. Star Wars character information.`;

    return createMetadata({
      title: person.name,
      description,
      ogType: "profile",
    });
  } catch (error) {
    return createMetadata({
      title: "Person Not Found",
      description: "The requested Star Wars character could not be found.",
    });
  }
}

async function PersonDetailsContent({ id }: { id: string }) {
  try {
    const { person, films } = await getPersonWithFilms(id);
    return <PersonDetailsPage person={person} films={films} />;
  } catch (error) {
    notFound();
  }
}

export default function PersonPage({ params }: PageProps) {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <PersonDetailsContent id={params.id} />
    </Suspense>
  );
}
