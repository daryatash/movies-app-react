import { useQuery } from '@tanstack/react-query'
import { getVideos } from '../../api/films'
import AsyncState from '../AsyncState'
import styles from './VideosTab.module.css'
import { useState } from 'react'

type VideosTabProps = {
  filmId: number,
  enabled: boolean
}

function getYoutubeId(url: string): string | null {
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
  const match = url.match(regex)
  return match ? match[1] : null
}

function getSourceLabel(site: string): string {
  if (site === 'KINOPOISK_WIDGET') return 'Смотреть на Кинопоиске'
  if (site === 'YANDEX_DISK') return 'Смотреть на Яндекс.Диске'
  return 'Смотреть видео'
}

export default function VideosTab({ filmId, enabled }: VideosTabProps) {
  const [visible, setVisible] = useState(5)

  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ['film', filmId, 'videos'],
    queryFn: () => getVideos(String(filmId)),
    enabled,
  })

  const allVideos = data?.items ?? []
  const visibleVideos = allVideos.slice(0, visible)

  return (
    <AsyncState
      loading={isPending}
      error={isError ? error : null}
      empty={!data || data.items.length === 0}
      onRetry={refetch}
    >
      <ul className={styles.list}>
        {visibleVideos.map((video) => {
          const youtubeId = video.site === 'YOUTUBE' ? getYoutubeId(video.url) : null

          if (youtubeId) {
            return (
              <li key={video.url} className={styles.item}>
                <div className={styles.playerWrapper}>
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeId}`}
                    title={video.name}
                    className={styles.player}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.youtubeFallback}
                >
                  Не работает видео? Открыть на YouTube
                </a>
                <p className={styles.videoName}>{video.name}</p>
              </li>
            )
          }

          return (
            <li key={video.url} className={styles.item}>
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                <span className={styles.linkName}>{video.name}</span>
                <span className={styles.linkSource}>{getSourceLabel(video.site)}</span>
              </a>
            </li>
          )
        })}
      </ul>
      {visible < allVideos.length && (
        <div className={styles.actions}>
          <button className={styles.showMore} onClick={() => setVisible(prev => prev + 5)}>
            Показать ещё
          </button>
          <button className={styles.showAll} onClick={() => setVisible(allVideos.length)}>
            Показать всё
          </button>
        </div>
      )}
    </AsyncState>
  )
}