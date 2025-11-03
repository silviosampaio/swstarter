// SWAPI API Types

export interface Person {
  uid: string;
  name: string;
  url: string;
}

export interface PersonDetails {
  uid: string;
  name: string;
  height: string;
  mass: string;
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string;
  gender: string;
  films: string[];
}

export interface Film {
  uid: string;
  title: string;
  url: string;
}

export interface FilmDetails {
  uid: string;
  title: string;
  episode_id: number;
  opening_crawl: string;
  director: string;
  producer: string;
  release_date: string;
  characters: string[];
}

// API Response Types

export interface SearchPeopleResponse {
  result: Person[];
}

export interface SearchFilmsResponse {
  result: Film[];
}

export interface PersonResponse {
  result: {
    properties: PersonDetails;
    uid: string;
  };
}

export interface FilmResponse {
  result: {
    properties: FilmDetails;
    uid: string;
  };
}

// SWAPI Search Response Types

export interface SwapiSearchResult<T> {
  result: Array<{
    uid: string;
    properties: T;
    url: string;
  }>;
}

export interface PersonProperties {
  name: string;
  url: string;
}

export interface FilmProperties {
  title: string;
  url: string;
}
