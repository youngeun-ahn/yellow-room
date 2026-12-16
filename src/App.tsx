import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Paper, ThemeProvider } from '@mui/material'
import theme from './theme'
import Router from './Router'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      retry: false,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      networkMode: 'always',
    },
    mutations: {
      networkMode: 'always',
    },
  },
})

function App () {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <Paper className="w-screen h-screen scrollbar-base">
          <Router />
        </Paper>
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default App
