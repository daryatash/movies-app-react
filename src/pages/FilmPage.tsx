import { Link, useLocation, useParams } from "react-router"
import { getFilmById } from "../api/films"
import { formatAgeLimit, formatType, getPosterUrl } from "../utils"
import styles from './FilmPage.module.css'
import { useFavourites } from "../context/FavouritesContext"
import RelationsSection from "../components/RelationsSection"
import SimilarsSection from "../components/SimilarsSection"
import { useQuery } from "@tanstack/react-query"
import { lazy, Suspense } from "react"

const FilmTabs = lazy(() => import('../components/film-tabs/FilmTabs'))

function FilmPage() {
  const { id } = useParams()

  const {
    data: film,
    isPending,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['film', id],
    queryFn: () => getFilmById(id!),
    enabled: !!id,
  })

  const location = useLocation()
  const from = location.state?.from || "/"

  const { toggle, isFavourite } = useFavourites()

  if (isPending) {
    return (
      <div className={styles.page}>
        <div className={styles.state} role="status">Загрузка…</div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className={styles.page}>
        <div className={styles.state} role="status">
          Ошибка: {error.message}{' '}
          <button className={styles.favouriteButton} onClick={() => refetch()}>
            Повторить
          </button>
        </div>
      </div>
    )
  }

  if (!film) {
    return (
      <div className={styles.page}>
        <div className={styles.state} role="status">Фильм не найден</div>
      </div>
    )
  }

  const favourite = isFavourite(film.kinopoiskId)

  return (
    <>
      <div className={styles.page}>
        <Link 
          to={from} 
          className={styles.backLink}
          aria-label="Вернуться на предыдущую страницу"
        >← Назад</Link>

        <div className={styles.hero}>
          <img
            className={styles.poster}
            src={getPosterUrl(film.posterUrl)}
            alt={`Постер фильма "${film.nameRu ?? film.nameOriginal}"`}
            width="222"
            height="333"
          />
          <div className={styles.info}>
            <h1 className={styles.title}>{film.nameRu ?? film.nameOriginal}</h1>
            {film.nameOriginal && film.nameOriginal !== film.nameRu &&
              <p className={styles.original}>{film.nameOriginal}</p>
            }
            {film.slogan && <p className={styles.slogan}>«{film.slogan}»</p>}

            <ul className={styles.meta}>
              {film.year && <li>{film.year}</li>}
              {film.filmLength && <li>{film.filmLength} мин</li>}
              {film.countries && film.countries.length > 0 && (
                <li>{film.countries.map(c => c.country).join(", ")}</li>
              )}
              {film.genres && film.genres.length > 0 && (
                <li>{film.genres.map(g => g.genre).join(", ")}</li>
              )}
            </ul>

            <div className={styles.ratings}>
              {film.ratingKinopoisk != null &&
                <span className={styles.rating}>Рейтинг на Кинопоиске: {film.ratingKinopoisk}</span>
              }
              {film.ratingImdb != null &&
                <span className={styles.rating}>Рейтинг на IMDb: {film.ratingImdb}</span>
              }
            </div>

            {film.webUrl &&
              <a className={styles.link} href={film.webUrl} target="_blank" rel="noopener noreferrer">
                Открыть на Кинопоиске
              </a>
            }

            {id && (
              <button
                className={`${styles.favouriteButton} ${favourite ? styles.favouriteButtonActive : ''}`}
                onClick={() => {
                  toggle({
                    kinopoiskId: film.kinopoiskId,
                    nameRu: film.nameRu,
                    nameOriginal: film.nameOriginal,
                    posterUrl: film.posterUrl,
                    year: film.year,
                  })
                }}
                aria-label={favourite ? `Удалить "${film.nameRu ?? film.nameOriginal}" из избранного` : `Добавить "${film.nameRu ?? film.nameOriginal}" в избранное`}
                aria-pressed={favourite}
              >
                {favourite ? 'Удалить из избранного' : 'Добавить в избранное'}
              </button>
            )}
          </div>
        </div>

        <section className={styles.description} aria-labelledby="description-heading">
          <h2 id="description-heading">Описание</h2>
          {film.shortDescription && <p>{film.shortDescription}</p>}
          {film.description && <p>{film.description}</p>}
          {film.editorAnnotation && <p className={styles.annotation}>{film.editorAnnotation}</p>}
        </section>

        <section className={styles.details} aria-labelledby="details-heading">
          <h2 id="details-heading">Детали</h2>
          {film.type && <span>Тип: {formatType(film.type)}</span>}
          {film.ratingAgeLimits && <span>Возрастное ограничение: {formatAgeLimit(film.ratingAgeLimits)}+</span>}
          {film.ratingMpaa && <span>Рейтинг MPAA: {film.ratingMpaa.toUpperCase()}</span>}
        </section>
      </div>
      
      <Suspense fallback={<div>Загрузка вкладок...</div>}>
        <FilmTabs filmId={film.kinopoiskId} filmType={film.type} />
      </Suspense>
      <RelationsSection />
      <SimilarsSection />
    </>
  )
}

export default FilmPage