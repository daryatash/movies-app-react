import { Link } from "react-router"
import styles from './Section.module.css'
import type { ReactNode } from "react"

type SectionProps = {
  title: string,
  linkTo?: string,
  linkText?: string,
  children: ReactNode
}

export default function Section({ title, linkTo, linkText, children }: SectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        {linkTo && (
          <Link to={linkTo} className={styles.link}>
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