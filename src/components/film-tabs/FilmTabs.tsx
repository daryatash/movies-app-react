import * as Tabs from '@radix-ui/react-tabs'
import VideosTab from './VideosTab'
import styles from './FilmTabs.module.css'
import StaffTab from './StaffTab'
import { useState } from 'react'
import ImagesTab from './ImagesTab'
import SeasonsTab from './SeasonsTab'
import ExternalSourcesTab from './ExternalSourcesTab'

type FilmTabsProps = {
  filmId: number,
  filmType: string
}

export default function FilmTabs({ filmId, filmType }: FilmTabsProps) {
  const [activeTab, setActiveTab] = useState('videos')

  const isSeries = filmType === 'TV_SERIES' || filmType === 'TV_SHOW'

  return (
    <Tabs.Root value={activeTab} onValueChange={setActiveTab} className={styles.tabs}>
      <Tabs.List className={styles.list} aria-label="Разделы с информацией о фильме">
        <Tabs.Trigger value="videos" className={styles.trigger}>Трейлеры</Tabs.Trigger>
        <Tabs.Trigger value="staff" className={styles.trigger}>Съёмочная группа</Tabs.Trigger>
        {isSeries && (
          <Tabs.Trigger value="seasons" className={styles.trigger}>Сезоны</Tabs.Trigger>
        )}
        <Tabs.Trigger value="images" className={styles.trigger}>Изображения</Tabs.Trigger>
        <Tabs.Trigger value="external-sources" className={styles.trigger}>Где посмотреть</Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="videos" className={styles.content}>
        <VideosTab filmId={filmId} enabled={activeTab === 'videos'} />
      </Tabs.Content>
      <Tabs.Content value="staff" className={styles.content}>
        <StaffTab filmId={filmId} enabled={activeTab === 'staff'} />
      </Tabs.Content>
      {isSeries && (
        <Tabs.Content value="seasons" className={styles.content}>
          <SeasonsTab filmId={filmId} enabled={activeTab === 'seasons'} />
        </Tabs.Content>
      )}
      <Tabs.Content value="images" className={styles.content}>
        <ImagesTab filmId={filmId} enabled={activeTab === 'images'} />
      </Tabs.Content>
      <Tabs.Content value="external-sources" className={styles.content}>
        <ExternalSourcesTab filmId={filmId} enabled={activeTab === 'external-sources'} />
      </Tabs.Content>
    </Tabs.Root>
  )
}