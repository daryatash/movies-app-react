import { useParams, useSearchParams } from "react-router"
import { getCollectionFilms } from "../api/films"
import { getCollectionTitle } from "../utils"
import AsyncState from "../components/AsyncState"
import CardsList from "../components/CardsList"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import Pagination from "../components/Pagination"
import styles from './CollectionPage.module.css'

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
    <div className={styles.page}>
      <h1 className={styles.title}>{getCollectionTitle(type)}</h1>
      <div aria-live="polite" aria-busy={isPending || isPlaceholderData}>
        <AsyncState
          loading={isPending}
          error={isError ? error : null}
          empty={!collectionFilms || collectionFilms.items.length === 0}
          onRetry={refetch}
        >
          <CardsList films={collectionFilms?.items ?? []} variant="grid"/>
        </AsyncState>
      </div>

      <div className={styles.paginationWrapper}>
        <Pagination
          currentPage={currentPage}
          totalPages={collectionFilms?.totalPages ?? 0}
          onPageChange={changePage}
          disabled={isPlaceholderData}
        />
      </div>
    </div>
  )
}