import { BrowserRouter } from 'react-router'
import AppRouter from './router/AppRouter'
import { FavouritesProvider } from './context/FavouritesContext'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './lib/query-client'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <FavouritesProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </FavouritesProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default App
