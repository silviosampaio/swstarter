import { Suspense } from "react";
import { getMovieWithPeople } from "@/lib/services/movie";
import MovieDetailsPage from "@/components/pages/MovieDetailsPage";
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
    const { film } = await getMovieWithPeople(params.id);
    const description =
      film.opening_crawl?.slice(0, 160) ||
      `Information about ${film.title} from the Star Wars saga.`;

    return createMetadata({
      title: film.title,
      description,
      ogType: "video.movie",
    });
  } catch (error) {
    return createMetadata({
      title: "Movie Not Found",
      description: "The requested Star Wars movie could not be found.",
    });
  }
}

async function MovieDetailsContent({ id }: { id: string }) {
  try {
    const { film, people } = await getMovieWithPeople(id);
    return <MovieDetailsPage film={film} people={people} />;
  } catch (error) {
    notFound();
  }
}

export default function MoviePage({ params }: PageProps) {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <MovieDetailsContent id={params.id} />
    </Suspense>
  );
}
