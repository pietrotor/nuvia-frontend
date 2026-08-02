import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AdminRoutesEnum, resolveRoutePath } from '@/utils'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to={resolveRoutePath(AdminRoutesEnum.HOME)} replace />
  },
  {
    id: AdminRoutesEnum.LOGIN,
    path: 'login',
    lazy: async () => {
      const { Login } = await import('@/features/auth/routes')
      const { GuestRoute } = await import('@/features/auth/components')
      return {
        element: (
          <GuestRoute redirectToId={AdminRoutesEnum.HOME}>
            <Login />
          </GuestRoute>
        )
      }
    }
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
          const { AdminLayout } = await import(
            '@/components/layouts/AdminLayout'
          )
          return {
            element: <AdminLayout />
          }
        },
        children: [
          {
            id: AdminRoutesEnum.HOME,
            index: true,
            element: <>Dashboard Home</>,
            handle: {
              breadcrumb: 'Inicio'
            }
          },
          // Aquí irán todas tus rutas protegidas
          // Ejemplo:
          {
            id: AdminRoutesEnum.PROPERTIES_LIST,
            path: 'properties',
            lazy: async () => {
              const { PropertiesListPage } = await import(
                '@/features/properties/routes'
              )
              return { element: <PropertiesListPage /> }
            },
            handle: {
              breadcrumb: 'Propiedades'
            }
          },
          {
            id: AdminRoutesEnum.CREATE_PROPERTY,
            path: 'properties/create',
            lazy: async () => {
              const { CreatePropertyPage } = await import(
                '@/features/properties/routes'
              )
              return { element: <CreatePropertyPage /> }
            },
            handle: {
              breadcrumb: 'Crear Propiedad'
            }
          }
        ]
      }
    ]
  },
  {
    path: '*',
    element: <>Ruta inexistente</>
  }
])
