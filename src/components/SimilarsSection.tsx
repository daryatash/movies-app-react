import { useParams } from "react-router"
import { getFilmSimilars } from "../api/films"
import Section from "./Section"
import AsyncState from "./AsyncState"
import CardsList from "./CardsList"
import { useQuery } from "@tanstack/react-query"

export default function SimilarsSection() {
  const { id } = useParams()

  const {
    data: similarsFilms,
    isPending,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['films', 'similars'],
    queryFn: () => getFilmSimilars(id!),
    enabled: !!id,
  })
  
  return (
      <Section title="Похожее">
        <AsyncState error={isError ? error : null} loading={isPending} empty={!similarsFilms || similarsFilms.items.length === 0} onRetry={refetch}>
          <CardsList films={similarsFilms?.items ?? []} variant="row" />
        </AsyncState>
      </Section>
  )
}