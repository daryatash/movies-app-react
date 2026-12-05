import { Link, useLocation } from "react-router"
import { getPosterUrl } from "../utils"
import styles from './Card.module.css'
import type { CardFilm } from "../types"

type CardProps = {
  film: CardFilm
}

export default function Card({film}: CardProps) {
  const location = useLocation()

  return (
    <li className={styles.card}>
      <Link
        to={`/film/${film.kinopoiskId}`}
        className={styles.link}
        state={{ from: location.pathname + location.search }}
        aria-label={`${film.nameRu ?? film.nameOriginal}${film.year ? `, ${film.year}` : ''}`}
      >
        <img
          src={getPosterUrl(film.posterUrl)}
          className={styles.image}
          width="222"
          height="333"
          alt=""
          loading="lazy"
        />
        <div className={styles.meta}>
          <span className={styles.name}>{film.nameRu ?? film.nameOriginal}</span>
          {film.year &&
            <span className={styles.year}>
              <time dateTime={film.year.toString()}>{film.year}</time>
            </span>
          }
        </div>
      </Link>
    </li>
  )
}