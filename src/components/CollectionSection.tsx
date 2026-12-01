import { useQuery } from "@tanstack/react-query"
import { getCollectionFilms } from "../api/films"
import { getCollectionTitle } from "../utils"
import AsyncState from "./AsyncState"
import CardsList from "./CardsList"
import Section from "./Section"

type CollectionSectionProps = {
  collectionType: string,
}

export default function CollectionSection({ collectionType }: CollectionSectionProps) {
  const {
    data: collectionFilms,
    isPending,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['films', 'collection', collectionType],
    queryFn: () => getCollectionFilms(collectionType, 1)
  })
  
  return (
    <Section title={getCollectionTitle(collectionType)} linkTo={`/collection/${collectionType}`} linkText="Смотреть все">
      <AsyncState error={isError ? error : null} loading={isPending} empty={!collectionFilms || collectionFilms.items.length === 0} onRetry={refetch}>
        <CardsList films={collectionFilms?.items ?? []} variant="row" />
      </AsyncState>
    </Section>
  )
}