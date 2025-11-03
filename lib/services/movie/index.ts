import { cache } from "react";
import { fetchFilm, fetchPeople } from "./fetchers";
import type { MovieWithPeople } from "./types";

export type { MovieWithPeople } from "./types";

export const getMovieWithPeople = cache(
  async (id: string): Promise<MovieWithPeople> => {
    const film = await fetchFilm(id);
    const people = await fetchPeople(film.characters);
    return { film, people };
  }
);
