import { useState } from "react"
import CardsList from "../components/CardsList"
import { useFavourites } from "../context/FavouritesContext"
import styles from './FavouritesPage.module.css'

function FavouritesPage() {
   const {
      favourites,
      clear
  } = useFavourites()

  const [confirming, setConfirming] = useState(false)

  if (favourites.length === 0) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>Избранное</h1>
        <div className={styles.empty} role="status">
          <p className={styles.emptyTitle}>У вас пока нет избранных фильмов</p>
          <p className={styles.emptyText}>Добавляйте фильмы на странице фильма, и они появятся здесь</p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Избранное</h1>
        <span className={styles.count}>{favourites.length} фильмов</span>
      </div>
      {favourites.length > 0 && <div className={styles.toolbar}>
        {!confirming ? (
          <button
            className={styles.clearButton}
            onClick={() => setConfirming(true)}
          >
            Очистить избранное
          </button>
        ) : (
          <div className={styles.confirm} role="alert">
            <span className={styles.confirmText}>Удалить все фильмы из избранного?</span>
            <button
              className={styles.confirmYes}
              onClick={() => {
                clear()
                setConfirming(false)
              }}
            >
              Да, удалить
            </button>
            <button
              className={styles.confirmNo}
              onClick={() => setConfirming(false)}
            >
              Отмена
            </button>
          </div>
        )}
      </div>}
      <CardsList films={favourites} variant="grid"/>
    </div>
  )
}

export default FavouritesPage