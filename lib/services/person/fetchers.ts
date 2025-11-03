import {
  getPersonById,
  getFilmById,
  extractIdFromUrl,
} from "@/lib/external/swapi";
import type { FilmListItem } from "@/types/components";

async function fetchFilm(filmUrl: string): Promise<FilmListItem | null> {
  const filmId = extractIdFromUrl(filmUrl);
  try {
    const film = await getFilmById(filmId);
    return { id: filmId, title: film.title };
  } catch {
    return null;
  }
}

export async function fetchFilms(filmUrls: string[]): Promise<FilmListItem[]> {
  const filmPromises = filmUrls.map(fetchFilm);
  const films = await Promise.all(filmPromises);
  return films.filter(Boolean) as FilmListItem[];
}

export async function fetchPerson(id: string) {
  return await getPersonById(id);
}
