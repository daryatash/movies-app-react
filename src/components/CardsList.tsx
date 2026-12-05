import type { CardFilm } from "../types"
import Card from "./Card"
import styles from './CardsList.module.css'

type CardsListProps = {
  films: CardFilm[],
  variant: "row" | "grid",
}

export default function CardsList({films, variant}: CardsListProps) {
  return (
    <ul className={`${styles.list} ${styles[variant]}`}>
      {films.map((film) => (
        <Card key={film.kinopoiskId} film={film}/>
      ))}
    </ul>
  )
}