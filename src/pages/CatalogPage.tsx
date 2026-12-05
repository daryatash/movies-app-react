import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { getFilms } from "../api/films"
import AsyncState from "../components/AsyncState"
import CardsList from "../components/CardsList"
import { useSearchParams } from "react-router"
import type { CatalogFilters } from "../types"
import Filters from "../components/Filters"
import styles from './CatalogPage.module.css' 
import Pagination from "../components/Pagination"

function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const num = (key: string) => {
    const param = searchParams.get(key)
    if (param === null || param === '') return undefined
    const numParam = Number(param)
    return Number.isFinite(numParam) ? numParam : undefined
  }

  const str = (key: string) => searchParams.get(key) || undefined

  const filters: CatalogFilters = {
    countries: num('countries'),
    genres: num('genres'),
    order: str('order') as CatalogFilters['order'],
    type: str('type') as CatalogFilters['type'],
    ratingFrom: num('ratingFrom'),
    ratingTo: num('ratingTo'),
    yearFrom: num('yearFrom'),
    yearTo: num('yearTo'),
    imdbId: str('imdbId'),
    keyword: str('keyword'),
    page: num('page')
  }

  const hasActiveFilters = searchParams.toString() !== ''

  const {
    data: films,
    isPending,
    isError,
    error,
    refetch,
    isPlaceholderData
  } = useQuery({
    queryKey: ['films', 'catalog', filters],
    queryFn: () => getFilms(filters),
    placeholderData: keepPreviousData,
  })

  function updateFilter(key: string, value: string | number | undefined) {
    setSearchParams(prev => {
      const nextSearchParams = new URLSearchParams(prev)
      if (value === undefined || value === null) {
        nextSearchParams.delete(key)
      } else {
        nextSearchParams.set(key, String(value))
      }
      if (key !== 'page') nextSearchParams.delete('page')
      return nextSearchParams
    }, { replace: false })
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Каталог</h1>
      <Filters filters={filters} onChange={updateFilter} />
      <div className={styles.toolbar}>
        {hasActiveFilters && (
          <button
            className={styles.resetButton}
            onClick={() => setSearchParams(new URLSearchParams())}
          >
            Сбросить фильтры
          </button>
        )}
      </div>
      <div aria-busy={isPending || isPlaceholderData} aria-live="polite">
        <AsyncState 
          loading={isPending} 
          error={isError ? error : null} 
          empty={!films || films.items.length === 0}
          onRetry={refetch}
        >
          <CardsList films={films?.items ?? []} variant="grid"/>
        </AsyncState>
      </div>
      <Pagination 
        currentPage={filters.page ?? 1} 
        totalPages={films?.totalPages ?? 0}
        onPageChange={(page) => updateFilter('page', page)}
        disabled={isPlaceholderData}
      />
    </div>
  )
}

export default CatalogPage