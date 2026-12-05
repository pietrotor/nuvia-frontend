import React, { Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from 'design-system-eduno'
import { queryClient } from './lib/react-query.ts'
import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import { router } from './routes/router.tsx'
import { AppPageLoader } from '@/components/AppPageLoader'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider
        theme={{
          primaryColor: '#14B8A6',
          canvasColor: '#F3F8F7',
          neutralColor: '#14B8A6',
          highlightColor: '#F6A67A'
        }}
      >
        <Suspense fallback={<AppPageLoader />}>
          <RouterProvider router={router} />
        </Suspense>
        <Toaster richColors position="bottom-right" />
      </ThemeProvider>
    </QueryClientProvider>
  </React.StrictMode>
)
