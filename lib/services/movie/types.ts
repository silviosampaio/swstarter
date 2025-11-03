/**
 * Movie Service Types
 */
import type { FilmDetails } from "@/types/api";
import type { PersonListItem } from "@/types/components";

export interface MovieWithPeople {
  film: FilmDetails;
  people: PersonListItem[];
}
