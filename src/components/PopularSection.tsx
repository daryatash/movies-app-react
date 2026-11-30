import { useQuery } from "@tanstack/react-query"
import { getCollectionFilms } from "../api/films"
import { getCollectionTitle } from "../utils"
import AsyncState from "./AsyncState"
import CardsList from "./CardsList"
import Section from "./Section"

const COLLECTION_TYPE = "TOP_POPULAR_ALL"

export default function PopularSection() {
  const {
    data: popularFilms,
    isPending,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['films', 'collection', COLLECTION_TYPE],
    queryFn: () => getCollectionFilms(COLLECTION_TYPE, 1)
  })
  
  return (
    <Section title={getCollectionTitle(COLLECTION_TYPE)} linkTo={`/collection/${COLLECTION_TYPE}`} linkText="Смотреть все">
      <AsyncState error={isError ? error : null} loading={isPending} empty={!popularFilms || popularFilms.items.length === 0} onRetry={refetch}>
        <CardsList films={popularFilms?.items ?? []} variant="row" />
      </AsyncState>
    </Section>
  )
}