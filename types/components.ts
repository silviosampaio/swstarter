import type { PersonDetails, FilmDetails } from "./api";

// Component Props Types

export type SearchType = "people" | "movies";

export interface SearchResult {
  uid: string;
  name?: string;
  title?: string;
}

export interface FilmListItem {
  id: string;
  title: string;
}

export interface PersonListItem {
  id: string;
  name: string;
}

// Atom Props

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary";
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
}

export interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}

export interface LogoProps {
  href: string;
}

export interface CardProps {
  children?: React.ReactNode;
  className?: string;
  minHeight?: string;
  maxHeight?: string;
  maxWidth?: string;
}

export interface TextProps {
  children: React.ReactNode;
  variant?: "h1" | "h2" | "h3" | "h4" | "body";
  color?: "primary" | "secondary" | "disabled";
  align?: "left" | "center" | "right";
  italic?: boolean;
  className?: string;
}

export interface RadioProps {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  label: string;
}

// Molecule Props

export interface PeopleListProps {
  people: PersonListItem[];
}

export interface FilmsListProps {
  films: FilmListItem[];
}

export interface SearchFormProps {
  searchType: SearchType;
  searchQuery: string;
  onTypeChange: (type: SearchType) => void;
  onQueryChange: (query: string) => void;
  onSearch: () => void;
  isLoading: boolean;
}

export interface ResultItemProps {
  name: string;
  href: string;
}

// Organism Props

export interface ResultsListProps {
  results: SearchResult[];
  isLoading: boolean;
  hasSearched: boolean;
  searchType: SearchType;
}

export interface PersonDetailsSectionProps {
  person: PersonDetails;
  films: FilmListItem[];
}

export interface MovieDetailsSectionProps {
  film: FilmDetails;
  people: PersonListItem[];
}

// Template Props

export interface AppTemplateProps {
  children: React.ReactNode;
}

// Page Props

export interface PersonDetailsPageProps {
  person: PersonDetails;
  films: FilmListItem[];
}

export interface MovieDetailsPageProps {
  film: FilmDetails;
  people: PersonListItem[];
}
