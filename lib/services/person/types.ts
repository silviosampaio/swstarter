/**
 * Person Service Types
 */
import type { PersonDetails } from "@/types/api";
import type { FilmListItem } from "@/types/components";

export interface PersonWithFilms {
  person: PersonDetails;
  films: FilmListItem[];
}
