import { Outlet } from "react-router"
import Header from "./Header"
import Footer from "./Footer"
import styles from './AppLayout.module.css'

function AppLayout() {
  return (
    <div className={styles['app-layout']}>
      <a href="#main-content" className={styles.skipLink}>Перейти к содержимому</a>
      <Header />
      <main id="main-content" className={styles['app-layout__main']}>
        <div className="container">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default AppLayout