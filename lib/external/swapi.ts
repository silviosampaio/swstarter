import type {
  Person,
  PersonDetails,
  Film,
  FilmDetails,
  PersonResponse,
  FilmResponse,
  SwapiSearchResult,
  PersonProperties,
  FilmProperties,
} from "@/types/api";

const SWAPI_BASE_URL =
  process.env.NEXT_PUBLIC_SWAPI_BASE_URL || "https://swapi.tech/api";
const REVALIDATE_TIME = Number(process.env.REVALIDATE_TIME) || 86400;

export async function searchPeople(query: string): Promise<Person[]> {
  const response = await fetch(
    `${SWAPI_BASE_URL}/people?name=${encodeURIComponent(query)}`,
    {
      next: { revalidate: REVALIDATE_TIME },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to search people");
  }

  const data: SwapiSearchResult<PersonProperties> = await response.json();
  const results = data.result || [];

  return results.map((item) => ({
    uid: item.uid,
    name: item.properties.name,
    url: item.properties.url,
  }));
}

export async function searchFilms(query: string): Promise<Film[]> {
  const response = await fetch(
    `${SWAPI_BASE_URL}/films?title=${encodeURIComponent(query)}`,
    {
      next: { revalidate: REVALIDATE_TIME },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to search films");
  }

  const data: SwapiSearchResult<FilmProperties> = await response.json();
  const results = data.result || [];

  return results.map((item) => ({
    uid: item.uid,
    title: item.properties.title,
    url: item.properties.url,
  }));
}

export async function getPersonById(id: string): Promise<PersonDetails> {
  const response = await fetch(`${SWAPI_BASE_URL}/people/${id}`, {
    next: { revalidate: REVALIDATE_TIME },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch person details");
  }

  const data: PersonResponse = await response.json();
  return {
    ...data.result.properties,
    uid: data.result.uid,
  };
}

export async function getFilmById(id: string): Promise<FilmDetails> {
  const response = await fetch(`${SWAPI_BASE_URL}/films/${id}`, {
    next: { revalidate: REVALIDATE_TIME },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch film details");
  }

  const data: FilmResponse = await response.json();
  return {
    ...data.result.properties,
    uid: data.result.uid,
  };
}

/**
 * Extracts numeric ID from SWAPI resource URL
 * @example extractIdFromUrl("https://swapi.tech/api/people/1/") // "1"
 */
export function extractIdFromUrl(url: string): string {
  const match = url.match(/\/(\d+)\/?$/);
  if (!match) {
    throw new Error(`Invalid SWAPI URL format: ${url}`);
  }
  return match[1];
}
