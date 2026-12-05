import { useState } from "react";

export function useShowMore<T>(items: T[], initialCount: number, step: number) {
  const [visible, setVisible] = useState(initialCount)

  const visibleItems = items.slice(0, visible)
  const hasMore = visible < items.length

  const showMore = () => setVisible(prev => prev + step)
  const showAll = () => setVisible(items.length)

  return {
    visibleItems,
    hasMore,
    showMore,
    showAll
  }
}