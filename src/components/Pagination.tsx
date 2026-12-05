import styles from './Pagination.module.css'

type PaginationProps = {
  currentPage: number,
  totalPages: number,
  onPageChange: (page: number) => void,
  disabled?: boolean
}

const ELLIPSIS = '...'

function getPageNumbers(currentPage: number, totalPages: number): (number | string)[] {
  const siblings = 1
  const maxPages = 7

  if (totalPages <= maxPages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const leftSibling = Math.max(currentPage - siblings, 2)
  const rightSibling = Math.min(currentPage + siblings, totalPages - 1)

  const showLeftEllipsis = leftSibling > 3
  const showRightEllipsis = rightSibling < totalPages - 2

  const pages: (number | string)[] = [1]

  if (showLeftEllipsis) {
    pages.push(ELLIPSIS)
  } else {
    for (let i = 2; i < leftSibling; i++) {
      pages.push(i)
    }
  }

  for (let i = leftSibling; i <= rightSibling; i++) {
    pages.push(i)
  }

  if (showRightEllipsis) {
    pages.push(ELLIPSIS)
  } else {
    for (let i = rightSibling + 1; i < totalPages; i++) {
      pages.push(i)
    }
  }

  pages.push(totalPages)

  return pages
}

export default function Pagination({ currentPage, totalPages, onPageChange, disabled }: PaginationProps) {
  if (totalPages <= 1) return null
  const pages = getPageNumbers(currentPage, totalPages)
  return (
    <nav className={styles.pagination} aria-label="Пагинация">
      <button
        className={styles.button}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={disabled || currentPage <= 1}
        aria-label="Предыдущая страница"
      >
        ←
      </button>

      {pages.map((page, index) => 
        page === ELLIPSIS ? (
          <span key={`ellipsis-${index}`} aria-hidden="true" className={styles.ellipsis}>…</span>
        ) : (
          <button
            key={page}
            className={`${styles.button} ${page === currentPage ? styles.active : ''}`}
            onClick={() => onPageChange(page as number)}
            disabled={disabled || page === currentPage}
            aria-current={page === currentPage ? 'page' : undefined}
            aria-label={`Страница ${page}`}
          >
            {page}
          </button>
        )
      )}

      <button
        className={styles.button}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={disabled || currentPage >= totalPages}
        aria-label="Следующая страница"
      >
        →
      </button>
    </nav>
  )
}