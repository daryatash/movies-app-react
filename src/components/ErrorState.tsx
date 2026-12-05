import styles from './ErrorState.module.css'

type ErrorStateProps = {
  message: string,
  onRetry: () => void
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className={styles.error} role="alert">
      <p className={styles.title}>Ошибка загрузки</p>
      <p className={styles.details}>{message}</p>
      <button className={styles.button} onClick={() => onRetry()}>
        Повторить
      </button>
    </div>
  )
}