import {
  getFilmById,
  getPersonById,
  extractIdFromUrl,
} from "@/lib/external/swapi";
import type { PersonListItem } from "@/types/components";

async function fetchPerson(personUrl: string): Promise<PersonListItem | null> {
  const personId = extractIdFromUrl(personUrl);
  try {
    const person = await getPersonById(personId);
    return { id: personId, name: person.name };
  } catch {
    return null;
  }
}

export async function fetchPeople(
  peopleUrls: string[]
): Promise<PersonListItem[]> {
  const peoplePromises = peopleUrls.map(fetchPerson);
  const people = await Promise.all(peoplePromises);
  return people.filter(Boolean) as PersonListItem[];
}

export async function fetchFilm(id: string) {
  return await getFilmById(id);
}
