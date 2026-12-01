import FilmsSection from "../components/FilmsSection"
import CollectionSection from "../components/CollectionSection"
import styles from './HomePage.module.css'

function HomePage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Главная</h1>
      <div className={styles.sections}>
        <FilmsSection />
        <CollectionSection collectionType="TOP_POPULAR_MOVIES" />
        <CollectionSection collectionType="POPULAR_SERIES" />
        <CollectionSection collectionType="CLOSES_RELEASES" />
        <CollectionSection collectionType="LOVE_THEME" />
        <CollectionSection collectionType="FAMILY" />
        {/* <CollectionSection collectionType="TOP_100_GREATEST_MOVIES" /> */}
      </div>
    </div>
  )
}

export default HomePage