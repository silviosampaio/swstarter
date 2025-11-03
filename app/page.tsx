import SearchPage from "@/components/pages/SearchPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search Star Wars Characters & Movies",
  description:
    "Search the complete Star Wars universe. Find detailed information about characters, films, and explore the entire saga. Powered by SWAPI.",
  openGraph: {
    title: "Search Star Wars Characters & Movies",
    description:
      "Search the complete Star Wars universe. Find detailed information about characters, films, and explore the entire saga.",
  },
};

export default function Home() {
  return <SearchPage />;
}
