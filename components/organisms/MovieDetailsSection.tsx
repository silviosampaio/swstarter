"use client";

import Grid from "@/components/atoms/Grid";
import Card from "@/components/atoms/Card";
import Text from "@/components/atoms/Text";
import type { MovieDetailsSectionProps } from "@/types/components";
import FlexColumn from "@/components/atoms/FlexColumn";
import Divider from "@/components/atoms/Divider";
import Spacer from "@/components/atoms/Spacer";
import Button from "@/components/atoms/Button";
import PeopleList from "@/components/molecules/PeopleList";
import { useRouter } from "next/navigation";

export default function MovieDetailsSection({
  film,
  people,
}: MovieDetailsSectionProps) {
  const router = useRouter();

  const handleBackToSearch = () => {
    router.push("/");
  };

  return (
    <Card maxWidth="1000px">
      <Text variant="h2">{film.title}</Text>
      <Spacer variant="md" />
      <Grid>
        <FlexColumn>
          <Text variant="h3">Opening Crawl</Text>
          <Divider />
          <Text variant="body">{film.opening_crawl}</Text>
          <Spacer variant="md" />
          <Button onClick={handleBackToSearch}>BACK TO SEARCH</Button>
        </FlexColumn>

        <FlexColumn>
          <Text variant="h3">Characters</Text>
          <Divider />
          <PeopleList people={people} />
        </FlexColumn>
      </Grid>
    </Card>
  );
}
