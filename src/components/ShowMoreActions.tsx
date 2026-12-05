import styles from './ShowMoreActions.module.css'

type ShowMoreActionsProps = {
  onShowMore: () => void,
  onShowAll: () => void
}

export default function ShowMoreActions({ onShowMore, onShowAll }: ShowMoreActionsProps) {
  return (
    <div className={styles.actions}>
      <button className={styles.showMore} onClick={onShowMore}>
        Показать ещё
      </button>
      <button className={styles.showAll} onClick={onShowAll}>
        Показать всё
      </button>
    </div>
  )
}