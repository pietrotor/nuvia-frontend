import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppRoutesEnum, resolveRoutePath } from '@/utils'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to={resolveRoutePath(AppRoutesEnum.AGENDA)} replace />
  },
  {
    id: AppRoutesEnum.LOGIN,
    path: 'login',
    lazy: async () => {
      const { Login } = await import('@/features/auth/routes')
      const { GuestRoute } = await import('@/features/auth/components')
      return {
        element: (
          <GuestRoute redirectToId={AppRoutesEnum.AGENDA}>
            <Login />
          </GuestRoute>
        )
      }
    }
  },
  {
    id: AppRoutesEnum.UNAUTHORIZED,
    path: 'unauthorized',
    element: (
      <main className="flex min-h-screen flex-col items-center justify-center gap-2 p-8 text-center">
        <h1 className="text-xl font-semibold">No tenés acceso a esta sección</h1>
        <p className="text-muted-foreground text-sm">
          Pedile a la dueña del negocio que te habilite el permiso.
        </p>
      </main>
    )
  },
  {
    path: 'app',
    lazy: async () => {
      const { ProtectedRoute } = await import('@/features/auth/components')
      return {
        element: <ProtectedRoute />
      }
    },
    children: [
      {
        lazy: async () => {
          const { AdminLayout } = await import('@/components/layouts')
          return {
            element: <AdminLayout />
          }
        },
        children: [
          {
            id: AppRoutesEnum.AGENDA,
            index: true,
            element: <>Agenda</>,
            handle: {
              breadcrumb: 'Agenda'
            }
          }
        ]
      }
    ]
  },
  {
    path: '*',
    element: (
      <main className="flex min-h-screen flex-col items-center justify-center gap-2 p-8 text-center">
        <h1 className="text-xl font-semibold">Esta página no existe</h1>
        <p className="text-muted-foreground text-sm">
          Revisá el enlace o volvé a la agenda.
        </p>
      </main>
    )
  }
])
