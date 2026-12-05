import * as Accordion from '@radix-ui/react-accordion'
import styles from './SeasonsTab.module.css'
import { useQuery } from '@tanstack/react-query'
import { getSeasons } from '../../api/films'
import AsyncState from '../AsyncState'

type SeasonsTabProps = {
  filmId: number,
  enabled: boolean
}

export default function SeasonsTab({ filmId, enabled }: SeasonsTabProps) {
  const {
    data, 
    isPending, 
    isError, 
    error, 
    refetch
  } = useQuery({
    queryKey: ['films', filmId, 'seasons'],
    queryFn: () => getSeasons(String(filmId)),
    enabled
  })

  const seasons = data?.items ?? []
  
  return (
    <AsyncState
      loading={isPending}
      error={isError ? error : null}
      empty={seasons.length === 0}
      onRetry={refetch}
    >
      <Accordion.Root type="single" collapsible defaultValue="season-1" className={styles.accordion} aria-label="Сезоны сериала">
        {seasons.map(season => (
          <Accordion.Item key={season.number} value={`season-${season.number}`} className={styles.item}>
            <Accordion.Header className={styles.header}>
              <Accordion.Trigger className={styles.trigger}>
                <span>Сезон {season.number}</span>
                <span className={styles.meta}>{season.episodes.length} серий</span>
                <span className={styles.chevron} aria-hidden>▾</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className={styles.content}>
              <ul className={styles.episodes}>
                {season.episodes.map(episode => (
                  <li key={episode.episodeNumber} className={styles.episode}>
                    <div className={styles.episodeHeader}>
                      <span className={styles.episodeNumber}>
                          {episode.episodeNumber} серия
                        </span>
                        {episode.nameRu && (
                          <span className={styles.episodeName}>{episode.nameRu}</span>
                        )}
                        {!episode.nameRu && episode.nameEn && (
                          <span className={styles.episodeName}>{episode.nameEn}</span>
                        )}
                        {episode.releaseDate && (
                          <time className={styles.episodeDate} dateTime={episode.releaseDate}>
                            {new Date(episode.releaseDate).toLocaleDateString('ru-RU')}
                          </time>
                        )}
                    </div>
                    {episode.synopsis && (
                      <p className={styles.episodeSynopsis}>{episode.synopsis}</p>
                    )}
                  </li>
                ))}
              </ul>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </AsyncState>
  )
}