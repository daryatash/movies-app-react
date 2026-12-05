import { Link } from "react-router"
import styles from './Section.module.css'
import { useId, type ReactNode } from "react"

type SectionProps = {
  title: string,
  linkTo?: string,
  linkText?: string,
  children: ReactNode
}

export default function Section({ title, linkTo, linkText, children }: SectionProps) {
  const headingId = useId()
  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.header}>
        <h2 id={headingId} className={styles.title}>{title}</h2>
        {linkTo && (
          <Link to={linkTo} className={styles.link} aria-label={`${linkText ?? "Смотреть все"} — ${title}`}>
            {linkText ?? "Смотреть все"}
          </Link>
        )}
      </div>
      <div className={styles.content}>
        {children}
      </div>
    </section>
  )
}