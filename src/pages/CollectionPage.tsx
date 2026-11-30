import { useParams, useSearchParams } from "react-router"
import { getCollectionFilms } from "../api/films"
import { getCollectionTitle } from "../utils"
import AsyncState from "../components/AsyncState"
import CardsList from "../components/CardsList"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import Pagination from "../components/Pagination"

export default function CollectionPage() {
  const { type } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()

  const pageParam = searchParams.get('page')
  const currentPage = pageParam ? Number(pageParam) : 1

  const {
    data: collectionFilms,
    isPending,
    isError,
    error,
    refetch,
    isPlaceholderData
  } = useQuery({
    queryKey: ['films', 'collection', type, currentPage],
    queryFn: () => getCollectionFilms(type!, currentPage),
    enabled: !!type,
    placeholderData: keepPreviousData
  })

  function changePage(page: number) {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      next.set('page', String(page))
      return next
    }, { replace: false })
  }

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

      <Pagination 
        currentPage={currentPage}
        totalPages={collectionFilms?.totalPages ?? 0}
        onPageChange={changePage}
        disabled={isPlaceholderData}
      />
    </>
  )
}