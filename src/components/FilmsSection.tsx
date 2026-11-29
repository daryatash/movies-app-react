import { useQuery } from "@tanstack/react-query"
import { getFilms } from "../api/films"
import AsyncState from "./AsyncState"
import CardsList from "./CardsList"
import Section from "./Section"

export default function FilmsSection() {
  const {
    data: films,
    isPending,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['films', 'all'],
    queryFn: () => getFilms(),
  })
  
  return (
    <Section title="Все фильмы" linkTo="/catalog" linkText="Смотреть все">
      <AsyncState error={isError ? error : null} loading={isPending} empty={!films || films.items.length === 0} onRetry={refetch}>
        <CardsList films={films?.items ?? []} variant="row" />
      </AsyncState>
    </Section>
  )
}