import { useQuery } from "@tanstack/react-query"
import { Link, useLocation, useParams } from "react-router"
import { getPersonById } from "../api/films"
import styles from './PersonPage.module.css'
import { useShowMore } from "../hooks/useShowMore"
import ShowMoreActions from "../components/ShowMoreActions"

export default function PersonPage() {
  const { id } = useParams()

  const {
    data: person, 
    isPending, 
    isError, 
    error, 
    refetch
  } = useQuery({
    queryKey: ['person', id],
    queryFn: () => getPersonById(id!),
    enabled: !!id
  })

  const location = useLocation()
  const from = location.state?.from || "/"

  const allFilms = person?.films ?? []
  const { visibleItems: visibleFilms, hasMore, showMore, showAll } = useShowMore(allFilms, 15, 15)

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
          <button className={styles.retryButton} onClick={() => refetch()}>
            Повторить
          </button>
        </div>
      </div>
    )
  }

  if (!person) {
    return (
      <div className={styles.page}>
        <div className={styles.state} role="status">Персона не найдена</div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <Link 
        to={from} 
        className={styles.backLink}
        aria-label="Вернуться на предыдущую страницу"
      >← Назад</Link>
      <div className={styles.hero}>
        <img
          src={person.posterUrl || `${import.meta.env.BASE_URL}images/no-poster.jpg`}
          alt={person.nameRu ?? person.nameEn ?? 'Без имени'}
          className={styles.poster}
          width="222"
          height="333"
        />
        <div className={styles.info}>
          <h1 className={styles.title}>{person.nameRu ?? person.nameEn}</h1>
          {person.nameEn && person.nameRu && (
            <p className={styles.original}>{person.nameEn}</p>
          )}
          {person.profession && (
            <p className={styles.profession}>{person.profession}</p>
          )}
          <ul className={styles.meta}>
            {person.birthday && <li>Родился: <time dateTime={person.birthday}>{new Date(person.birthday).toLocaleDateString('ru-RU')}</time></li>}
            {person.birthplace && <li>{person.birthplace}</li>}
            {person.death && <li>Умер: <time dateTime={person.death}>{new Date(person.death).toLocaleDateString('ru-RU')}</time></li>}
            {person.growth && <li>Рост: {person.growth} см</li>}
          </ul>
          {person.webUrl && (
            <a
              href={`https://www.kinopoisk.ru/name/${person.webUrl}/`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              Открыть на Кинопоиске
            </a>
          )}
        </div>
      </div>

      {person.facts && person.facts.length > 0 && (
        <section className={styles.section}>
          <h2>Факты</h2>
          <ul className={styles.facts}>
            {person.facts.map((fact, i) => (
              <li key={i} className={styles.fact}>{fact}</li>
            ))}
          </ul>
        </section>
      )}

      {allFilms.length > 0 && (
        <section className={styles.section}>
          <h2>Фильмография</h2>
          <ul className={styles.films}>
            {visibleFilms.map((film, index) => (
              <li key={`${film.filmId}-${film.professionKey}-${index}`} className={styles.film}>
                <Link to={`/film/${film.filmId}`} className={styles.filmLink}>
                  <span className={styles.filmName}>{film.nameRu ?? film.nameEn}</span>
                  {film.year && <span className={styles.filmYear}>{film.year}</span>}
                  {film.description && <span className={styles.filmRole}>{film.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
          {hasMore && <ShowMoreActions onShowMore={showMore} onShowAll={showAll} />}
        </section>
      )}
    </div>
  )
}