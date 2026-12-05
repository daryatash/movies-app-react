import { BrowserRouter } from 'react-router'
import AppRouter from './router/AppRouter'
import { FavouritesProvider } from './context/FavouritesContext'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './lib/query-client'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import ScrollToTop from './components/ScrollToTop'

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <FavouritesProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <ScrollToTop />
          <AppRouter />
        </BrowserRouter>
      </FavouritesProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default App
