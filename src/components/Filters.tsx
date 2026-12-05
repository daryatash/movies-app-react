import { useQuery } from "@tanstack/react-query"
import { getFilters } from "../api/films"
import type { CatalogFilters } from "../types"
import { useEffect, useState } from "react"
import { useDebounce } from "../hooks/useDebounce"
import styles from './Filters.module.css'

type FiltersProps = {
  filters: CatalogFilters,
  onChange: (key: string, value: string | number | undefined) => void
}

export default function Filters({filters, onChange}: FiltersProps) {
  const [keyword, setKeyword] = useState(filters.keyword ?? '')
  const debouncedKeyword = useDebounce(keyword, 500)

  useEffect(() => {
    if (debouncedKeyword !== (filters.keyword ?? '')) {
      onChange('keyword', debouncedKeyword || undefined)
    }
  }, [debouncedKeyword, filters.keyword])

  const [ratingFrom, setRatingFrom] = useState(filters.ratingFrom != null ? String(filters.ratingFrom) : '') 
  const [ratingTo, setRatingTo] = useState(filters.ratingTo != null ? String(filters.ratingTo) : '')
  const [yearFrom, setYearFrom] = useState('') 
  const [yearTo, setYearTo] = useState('') 

  useEffect(() => {
    setRatingFrom(filters.ratingFrom != null ? String(filters.ratingFrom) : '')
  }, [filters.ratingFrom])

  useEffect(() => {
    setRatingTo(filters.ratingTo != null ? String(filters.ratingTo) : '')
  }, [filters.ratingTo])

  useEffect(() => {
    setYearFrom(filters.yearFrom != null ? String(filters.yearFrom) : '')
  }, [filters.yearFrom])

  useEffect(() => {
    setYearTo(filters.yearTo != null ? String(filters.yearTo) : '')
  }, [filters.yearTo])

  useEffect(() => {
    setKeyword(filters.keyword ?? '')
  }, [filters.keyword])

  const {
    data: filtersId
  } = useQuery({
    queryKey: ['filters'],
    queryFn: getFilters,
    staleTime: Infinity,
  })

  return (
    <div className={styles.filters}>
      <div className={styles.field}>
        <label htmlFor="genre" className={styles.label}>Жанр</label>
        <select
          id="genre"
          className={styles.control}
          value={filters.genres ?? ''}
          onChange={(e) => {
            const value = e.target.value
            onChange('genres', value ? Number(value) : undefined)
          }}
        >
          <option value="">Все жанры</option>
          {filtersId?.genres.map(g => <option key={g.id} value={g.id}>{g.genre}</option>)}
        </select>
      </div>
      
      <div className={styles.field}>
        <label htmlFor="country" className={styles.label}>Страна</label>
        <select
          id="country"
          className={styles.control}
          value={filters.countries ?? ''}
          onChange={(e) => {
            const value = e.target.value
            onChange('countries', value ? Number(value) : undefined)
          }}
        >
          <option value="">Все страны</option>
          {filtersId?.countries.map(c => <option key={c.id} value={c.id}>{c.country}</option>)}
        </select>
      </div>
      
      <div className={styles.field}>
        <label htmlFor="order" className={styles.label}>Сортировка</label>
        <select
          id="order"
          className={styles.control}
          value={filters.order ?? 'RATING'}
          onChange={(e) => {
            const value = e.target.value
            onChange('order', value ? value : undefined)
          }}
        >
          <option value="RATING">По рейтингу</option>
          <option value="NUM_VOTE">По количеству голосов</option>
          <option value="YEAR">По году</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="type" className={styles.label}>Вид</label>
        <select
          id="type"
          className={styles.control}
          value={filters.type ?? 'ALL'}
          onChange={(e) => {
            const value = e.target.value
            onChange('type', value ? value : undefined)
          }}
        >
          <option value="ALL">Все виды</option>
          <option value="FILM">Фильмы</option>
          <option value="TV_SHOW">ТВ-шоу</option>
          <option value="TV_SERIES">Сериалы</option>
          <option value="MINI_SERIES">Мини-сериалы</option>
        </select>
      </div>

      <div className={`${styles.field} ${styles.fieldWide}`}>
        <label htmlFor="keyword" className={styles.label}>Поиск</label>
        <input 
          id="keyword" 
          className={styles.control}
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Поиск по названию"
          autoComplete="off"
        />
      </div>

      <fieldset className={styles.fieldset}>
        <legend className={styles.label}>Рейтинг</legend>
        <div className={styles.range}>
          <label htmlFor="ratingFrom" className="visuallyHidden">Минимальный рейтинг</label>
          <input 
            id="ratingFrom" 
            className={styles.rangeInput}
            aria-label="Минимальный рейтинг" 
            type="text"
            inputMode="decimal"
            placeholder="От 0"
            autoComplete="off"
            value={ratingFrom}
            onChange={(e) => {
              let value = e.target.value.replace(/[^0-9.]/g, '')
              const parts = value.split('.')
              if (parts.length > 2) value = parts[0] + '.' + parts.slice(1).join('')
              if (Number(value) > 10) value = '10'
              if (value === '.') value = ''
              setRatingFrom(value)
            }}
            onBlur={() => onChange('ratingFrom', ratingFrom ? Number(ratingFrom) : undefined)}
          />
          <span className={styles.rangeSeparator} aria-hidden="true">—</span>
          <label htmlFor="ratingTo" className="visuallyHidden">Максимальный рейтинг</label>
          <input 
            id="ratingTo" 
            className={styles.rangeInput}
            aria-label="Максимальный рейтинг" 
            type="text"
            inputMode="decimal"
            placeholder="До 10"
            autoComplete="off"
            value={ratingTo}
            onChange={(e) => {
              let value = e.target.value.replace(/[^0-9.]/g, '')
              const parts = value.split('.')
              if (parts.length > 2) value = parts[0] + '.' + parts.slice(1).join('')
              if (Number(value) > 10) value = '10'
              if (value === '.') value = ''
              setRatingTo(value)
            }}
            onBlur={() => {
              const from = ratingFrom ? Number(ratingFrom) : undefined
              const to = ratingTo ? Number(ratingTo) : undefined
              if (to != null && from != null && to < from) return
              onChange('ratingTo', to)
            }}
          />
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.label}>Год</legend>
        <div className={styles.range}>
          <label htmlFor="yearFrom" className="visuallyHidden">Год от</label>
          <input
            id="yearFrom"
            aria-label="Год от"
            type="text"
            inputMode="numeric"
            placeholder="1990"
            autoComplete="off"
            maxLength={4}
            className={styles.rangeInput}
            value={yearFrom}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '')
              setYearFrom(value)
            }}
            onBlur={() => {
              onChange('yearFrom', yearFrom ? Number(yearFrom) : undefined)
            }}
          />
          <span className={styles.rangeSeparator} aria-hidden="true">—</span>
          <label htmlFor="yearTo" className="visuallyHidden">Год до</label>
          <input
            id="yearTo"
            aria-label="Год до"
            type="text"
            inputMode="numeric"
            placeholder="2026"
            autoComplete="off"
            maxLength={4}
            className={styles.rangeInput}
            value={yearTo}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '')
              setYearTo(value)
            }}
            onBlur={() => {
              const from = yearFrom ? Number(yearFrom) : undefined
              const to = yearTo ? Number(yearTo) : undefined
              if (to != null && from != null && to < from) return
              onChange('yearTo', to)
            }}
          />
        </div>
      </fieldset>
    </div>
  )
}