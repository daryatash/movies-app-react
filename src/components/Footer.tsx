import { Link, NavLink } from "react-router"
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logo}>
            <svg
              className={styles.logoIcon}
              width="32"
              height="32"
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <path fill="currentColor" d="M0 1a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm4 0v6h8V1zm8 8H4v6h8zM1 1v2h2V1zm2 3H1v2h2zM1 7v2h2V7zm2 3H1v2h2zm-2 3v2h2v-2zM15 1h-2v2h2zm-2 3v2h2V4zm2 3h-2v2h2zm-2 3v2h2v-2zm2 3h-2v2h2z"/>
            </svg>
            <span className={styles.logoTitle}>КиноПолка</span>
          </Link>
          <p className={styles.tagline}>
            Каталог фильмов, коллекций и избранного
          </p>
        </div>

        <nav className={styles.nav} aria-label="Навигация в футере">
          <div className={styles.navColumn}>
            <h3 className={styles.navTitle}>Разделы</h3>
            <NavLink to="/" end className={styles.navLink}>Главная</NavLink>
            <NavLink to="/catalog" className={styles.navLink}>Каталог</NavLink>
            <NavLink to="/favourites" className={styles.navLink}>Избранное</NavLink>
          </div>

          <div className={styles.navColumn}>
            <h3 className={styles.navTitle}>Коллекции</h3>
            <Link to="/collection/TOP_POPULAR_ALL" className={styles.navLink}>Популярное</Link>
            <Link to="/collection/TOP_250_MOVIES" className={styles.navLink}>Топ 250</Link>
            <Link to="/collection/VAMPIRE_THEME" className={styles.navLink}>Вампиры</Link>
            <Link to="/collection/COMICS_THEME" className={styles.navLink}>Комиксы</Link>
          </div>
        </nav>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {year} КиноПолка
          </p>
          <p className={styles.credits}>
            Данные предоставлены{' '}
            <a
              href="https://kinopoiskapiunofficial.tech"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditsLink}
              aria-label="Kinopoisk API Unofficial (откроется в новой вкладке)"
            >
              Kinopoisk API Unofficial
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}