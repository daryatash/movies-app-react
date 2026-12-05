import { useQuery } from '@tanstack/react-query'
import { getExternalSources } from '../../api/films'
import AsyncState from '../AsyncState'
import styles from './ExternalSourcesTab.module.css'

type ExternalSourcesTabProps = {
  filmId: number,
  enabled: boolean,
}

export default function ExternalSourcesTab({ filmId, enabled }: ExternalSourcesTabProps) {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ['films', filmId, 'external_sources'],
    queryFn: () => getExternalSources(String(filmId)),
    enabled,
  })

  const sources = data?.items ?? []

  return (
    <AsyncState
      loading={isPending}
      error={isError ? error : null}
      empty={sources.length === 0}
      onRetry={refetch}
    >
      <ul className={styles.list}>
        {sources.map(source => (
          <li key={source.url} className={styles.item}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              aria-label={`Смотреть на ${source.platform} (откроется в новой вкладке)`}
            >
              {source.logoUrl ? (
                <img
                  src={source.logoUrl}
                  alt=""
                  className={styles.logo}
                  loading="lazy"
                />
              ) : (
                <span className={styles.logoFallback} aria-hidden="true">
                  {source.platform.charAt(0)}
                </span>
              )}
              <span className={styles.platform}>{source.platform}</span>
              <span className={styles.arrow} aria-hidden>→</span>
            </a>
          </li>
        ))}
      </ul>
    </AsyncState>
  )
}