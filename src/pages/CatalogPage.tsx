import { useQuery } from "@tanstack/react-query"
import { getAllFilms } from "../api/films"
import AsyncState from "../components/AsyncState"
import CardsList from "../components/CardsList"

function CatalogPage() {
  const {
    data: films,
    isPending,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['films', 'all'],
    queryFn: getAllFilms,
  })

  return (
    <>
      <h1>Каталог</h1>
      <AsyncState 
        loading={isPending} 
        error={isError ? error : null} 
        empty={!films || films.items.length === 0}
        onRetry={refetch}
      >
        <CardsList films={films?.items ?? []} variant="grid"/>
      </AsyncState>
    </>
  )
}

export default CatalogPage