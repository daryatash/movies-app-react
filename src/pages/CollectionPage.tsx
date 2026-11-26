import { useParams } from "react-router"
import { getCollectionFilms } from "../api/films"
import { getCollectionTitle } from "../utils"
import AsyncState from "../components/AsyncState"
import CardsList from "../components/CardsList"
import { useQuery } from "@tanstack/react-query"

export default function CollectionPage() {
  const { type } = useParams()

  const {
    data: collectionFilms,
    isPending,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['films', 'collection', type],
    queryFn: () => getCollectionFilms(type!),
    enabled: !!type,
  })

  return (
    <>
      <h1>{getCollectionTitle(type)}</h1>
      <AsyncState 
        loading={isPending} 
        error={isError ? error : null} 
        empty={!collectionFilms || collectionFilms.items.length === 0}
        onRetry={refetch}
      >
        <CardsList films={collectionFilms?.items ?? []} variant="grid"/>
      </AsyncState>
    </>
  )
}