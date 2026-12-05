import { useState } from "react"
import styles from './ImagesTab.module.css'
import { useInfiniteQuery } from "@tanstack/react-query"
import { getImages } from "../../api/films"
import AsyncState from "../AsyncState"

const IMAGE_TYPES = [
  { value: 'STILL', label: 'Кадры' },
  { value: 'SHOOTING', label: 'Изображения со съемок' },
  { value: 'POSTER', label: 'Постеры' },
  { value: 'FAN_ART', label: 'Фан-арты' },
  { value: 'PROMO', label: 'Промо' },
  { value: 'CONCEPT', label: 'Концепт-арты' },
  { value: 'WALLPAPER', label: 'Обои' },
  { value: 'COVER', label: 'Обложки' },
  { value: 'SCREENSHOT', label: 'Скриншоты' },
]

type ImagesTabProps = {
  filmId: number,
  enabled: boolean,
}

export default function ImagesTab({ filmId, enabled }: ImagesTabProps) {
  const [imageType, setImageType] = useState('STILL')

  const {
    data, 
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage, 
    isPending, 
    isError, 
    error, 
    refetch
  } = useInfiniteQuery({
    queryKey: ['films', filmId, 'images', imageType],
    queryFn: ({ pageParam }) => getImages(String(filmId), imageType, String(pageParam)),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) => {
      if (lastPageParam < lastPage.totalPages) return lastPageParam + 1
      return undefined
    },
    enabled
  })

  const allImages = data?.pages.flatMap(page => page.items) ?? []

  return (
    <>
      <div className={styles.typeFilter}>
        <label htmlFor="image-type">Тип изображений</label>
        <select 
          id="image-type"
          className={styles.select}
          value={imageType}
          onChange={(e) => setImageType(e.target.value)}
        >
          {IMAGE_TYPES.map(type => (
            <option key={type.value} value={type.value}>{type.label}</option>
          ))}
        </select>
      </div>

      <AsyncState
        loading={isPending} 
        error={isError ? error : null} 
        empty={allImages.length === 0} 
        onRetry={refetch}
      >
        <ul className={styles.grid}>
          {allImages.map(image => (
            <li key={image.imageUrl} className={styles.item}>
              <a 
                href={image.imageUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label={`Открыть изображение в полном размере (откроется в новой вкладке)`}
              >
                <img src={image.previewUrl} alt="" className={styles.image} loading="lazy" />
              </a>
            </li>
          ))}
        </ul>
        {hasNextPage && 
          <button 
            className={styles.showMore} 
            onClick={() => fetchNextPage()} 
            disabled={isFetchingNextPage}
            aria-label="Показать ещё изображения"
          >
            {isFetchingNextPage ? 'Загрузка...' : 'Показать ещё'}
          </button>
        }
      </AsyncState>
    </>
  )
}