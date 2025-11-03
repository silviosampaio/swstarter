"use client";

import Grid from "@/components/atoms/Grid";
import Card from "@/components/atoms/Card";
import Text from "@/components/atoms/Text";
import type { PersonDetailsSectionProps } from "@/types/components";
import FlexColumn from "../atoms/FlexColumn";
import Divider from "../atoms/Divider";
import Spacer from "../atoms/Spacer";
import Button from "../atoms/Button";
import FilmsList from "@/components/molecules/FilmsList";
import { useRouter } from "next/navigation";

export default function PersonDetailsSection({
  person,
  films,
}: PersonDetailsSectionProps) {
  const router = useRouter();

  const handleBackToSearch = () => {
    router.push("/");
  };

  return (
    <Card maxWidth="1000px">
      <Text variant="h2">{person.name}</Text>
      <Spacer variant="md" />
      <Grid>
        <FlexColumn>
          <Text variant="h3">Details</Text>
          <Divider />
          <Text variant="body">Birth Year: {person.birth_year}</Text>
          <Text variant="body">Gender: {person.gender}</Text>
          <Text variant="body">Eye Color: {person.eye_color}</Text>
          <Text variant="body">Hair Color: {person.hair_color}</Text>
          <Text variant="body">Height: {person.height} cm</Text>
          <Text variant="body">Mass: {person.mass} kg</Text>
          <Spacer variant="md" />
          <Button onClick={handleBackToSearch}>BACK TO SEARCH</Button>
        </FlexColumn>

        <FlexColumn>
          <Text variant="h3">Movies</Text>
          <Divider />
          <FilmsList films={films} />
        </FlexColumn>
      </Grid>
    </Card>
  );
}
