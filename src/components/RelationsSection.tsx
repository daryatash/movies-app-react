import { useParams } from "react-router"
import { getFilmRelations } from "../api/films"
import Section from "./Section"
import AsyncState from "./AsyncState"
import CardsList from "./CardsList"
import { useQuery } from "@tanstack/react-query"

const ALLOWED_RELATIONS_TYPES = new Set([
  'SEQUEL',
  'PREQUEL',
  'EDITED_INTO',
  'SPIN_OFF',
  'REMAKE',
  'VERSION',
  'SPOOFED'
])

export default function RelationsSection() {
  const { id } = useParams()

  const {
    data: relationsFilms,
    isPending,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['films', 'relations', id],
    queryFn: () => getFilmRelations(id!),
    enabled: !!id,
  })

  const filteredRelations = relationsFilms?.items.filter(item => ALLOWED_RELATIONS_TYPES.has(item.relationType)) ?? []

  return (
      <Section title="Связанное">
        <AsyncState error={isError ? error : null} loading={isPending} empty={filteredRelations.length === 0} onRetry={refetch}>
          <CardsList films={filteredRelations} variant="row" />
        </AsyncState>
      </Section>
  )
}