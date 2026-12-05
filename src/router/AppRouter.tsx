import { Route, Routes } from "react-router"
import AppLayout from "../components/AppLayout"
import HomePage from "../pages/HomePage"
import { lazy, Suspense } from "react"

const CatalogPage = lazy(() => import('../pages/CatalogPage'))
const CollectionPage = lazy(() => import('../pages/CollectionPage'))
const FavouritesPage = lazy(() => import('../pages/FavoritesPage'))
const FilmPage = lazy(() => import('../pages/FilmPage'))
const PersonPage = lazy(() => import('../pages/PersonPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

export default function AppRouter() {
  return (
    <Suspense fallback={<div>Загрузка страницы...</div>}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/collection/:type" element={<CollectionPage />} />
          <Route path="/favourites" element={<FavouritesPage />} />
          <Route path="/film/:id" element={<FilmPage />} />
          <Route path="/person/:id" element={<PersonPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}