import { cache } from "react";
import { fetchPerson, fetchFilms } from "./fetchers";
import type { PersonWithFilms } from "./types";

export type { PersonWithFilms } from "./types";

export const getPersonWithFilms = cache(
  async (id: string): Promise<PersonWithFilms> => {
    const person = await fetchPerson(id);
    const films = await fetchFilms(person.films);
    return { person, films };
  }
);
