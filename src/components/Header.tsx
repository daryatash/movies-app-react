import { NavLink, Link } from "react-router"
import styles from './Header.module.css'
import { useFavourites } from "../context/FavouritesContext"

export default function Header() {
  const { favourites } = useFavourites()

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo}>
          <svg
            className={styles.logoIcon}
            width="40"
            height="40"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path fill="currentColor" d="M0 1a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm4 0v6h8V1zm8 8H4v6h8zM1 1v2h2V1zm2 3H1v2h2zM1 7v2h2V7zm2 3H1v2h2zm-2 3v2h2v-2zM15 1h-2v2h2zm-2 3v2h2V4zm2 3h-2v2h2zm-2 3v2h2v-2zm2 3h-2v2h2z"/>
          </svg>
          <span className={styles.logoTitle}>КиноПолка</span>
        </Link>

        <nav className={styles.nav} aria-label="Основная навигация">
          <NavLink
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
            to="/"
            end
          >
            Главная
          </NavLink>
          <NavLink
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
            to="/catalog"
          >
            Каталог
          </NavLink>
          <NavLink
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
            to="/favourites"
            aria-label={`Избранное, ${favourites.length} фильмов`}
          >
            Избранное
            <span className={styles.counter} aria-hidden="true">{favourites.length}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}