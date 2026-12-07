import { createBrowserRouter, Navigate } from 'react-router-dom'

import { AppPageLoader } from '@/components/AppPageLoader'
import { UserRoleEnum } from '@/features/auth/types'
import { AppRoutesEnum, resolveRoutePath } from '@/utils'

import { RouteErrorElement } from './RouteErrorElement'

export const router = createBrowserRouter([
  {
    // Last resort for the whole app: the shell, the guards or a route module fell.
    errorElement: <RouteErrorElement variant="screen" />,
    HydrateFallback: AppPageLoader,
    children: [
      {
        path: '/',
        element: (
          <Navigate to={resolveRoutePath(AppRoutesEnum.AGENDA)} replace />
        )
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
        id: AppRoutesEnum.FORGOT_PASSWORD,
        path: 'forgot-password',
        lazy: async () => {
          const { ForgotPassword } = await import('@/features/auth/routes')
          const { GuestRoute } = await import('@/features/auth/components')
          return {
            element: (
              <GuestRoute redirectToId={AppRoutesEnum.AGENDA}>
                <ForgotPassword />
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
            <h1 className="text-xl font-semibold">
              No tenés acceso a esta sección
            </h1>
            <p className="text-sm text-muted-foreground">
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
                // Scoped to the pages: this error element renders in the layout's Outlet,
                // so the sidebar survives a page that could not even be loaded.
                errorElement: <RouteErrorElement variant="page" />,
                children: [
                  {
                    id: AppRoutesEnum.AGENDA,
                    index: true,
                    lazy: async () => {
                      const { Agenda } = await import(
                        '@/features/appointments/routes'
                      )
                      return { element: <Agenda /> }
                    },
                    handle: {
                      breadcrumb: 'Agenda'
                    }
                  },
                  {
                    id: AppRoutesEnum.CONVERSATIONS,
                    path: 'conversations',
                    lazy: async () => {
                      const { ConversationsPage } = await import(
                        '@/features/conversations/routes'
                      )
                      return { element: <ConversationsPage /> }
                    },
                    handle: {
                      breadcrumb: 'Conversaciones'
                    }
                  },
                  {
                    id: AppRoutesEnum.CLIENTS,
                    path: 'clients',
                    lazy: async () => {
                      const { ClientsPage } = await import(
                        '@/features/clients/routes'
                      )
                      return { element: <ClientsPage /> }
                    },
                    handle: {
                      breadcrumb: 'Clientas'
                    }
                  },
                  {
                    id: AppRoutesEnum.CLIENT_DETAIL,
                    path: 'clients/:clientId',
                    lazy: async () => {
                      const { ClientDetailPage } = await import(
                        '@/features/clients/routes'
                      )
                      return { element: <ClientDetailPage /> }
                    },
                    handle: {
                      breadcrumb: 'Ficha',
                      sidebarId: AppRoutesEnum.CLIENTS
                    }
                  },
                  {
                    id: AppRoutesEnum.SERVICES,
                    path: 'services',
                    lazy: async () => {
                      const { ServicesPage } = await import(
                        '@/features/services/routes'
                      )
                      return { element: <ServicesPage /> }
                    },
                    handle: {
                      breadcrumb: 'Servicios'
                    }
                  },
                  {
                    id: AppRoutesEnum.PROFESSIONALS,
                    path: 'professionals',
                    lazy: async () => {
                      const { ProfessionalsPage } = await import(
                        '@/features/professionals/routes'
                      )
                      return { element: <ProfessionalsPage /> }
                    },
                    handle: {
                      breadcrumb: 'Profesionales'
                    }
                  },
                  {
                    id: AppRoutesEnum.PROFESSIONAL_DETAIL,
                    path: 'professionals/:professionalId',
                    lazy: async () => {
                      const { ProfessionalDetailPage } = await import(
                        '@/features/professionals/routes'
                      )
                      return { element: <ProfessionalDetailPage /> }
                    },
                    handle: {
                      breadcrumb: 'Ficha',
                      sidebarId: AppRoutesEnum.PROFESSIONALS
                    }
                  },
                  {
                    id: AppRoutesEnum.BRANCHES,
                    path: 'branches',
                    lazy: async () => {
                      const { BranchesPage } = await import(
                        '@/features/branches/routes'
                      )
                      return { element: <BranchesPage /> }
                    },
                    handle: {
                      breadcrumb: 'Sucursales'
                    }
                  },
                  {
                    id: AppRoutesEnum.BRANCH_NEW,
                    path: 'branches/new',
                    lazy: async () => {
                      const { BranchNewPage } = await import(
                        '@/features/branches/routes'
                      )
                      return { element: <BranchNewPage /> }
                    },
                    handle: {
                      breadcrumb: 'Nueva sucursal',
                      sidebarId: AppRoutesEnum.BRANCHES
                    }
                  },
                  {
                    id: AppRoutesEnum.BRANCH_DETAIL,
                    path: 'branches/:branchId',
                    lazy: async () => {
                      const { BranchDetailPage } = await import(
                        '@/features/branches/routes'
                      )
                      return { element: <BranchDetailPage /> }
                    },
                    handle: {
                      breadcrumb: 'Sucursal',
                      sidebarId: AppRoutesEnum.BRANCHES
                    }
                  },
                  {
                    id: AppRoutesEnum.USERS,
                    path: 'users',
                    lazy: async () => {
                      const { ProtectedRoute } = await import(
                        '@/features/auth/components'
                      )
                      const { UsersPage } = await import(
                        '@/features/users/routes'
                      )
                      return {
                        element: (
                          <ProtectedRoute
                            allowedRoles={[UserRoleEnum.OWNER]}
                            unauthorizedRedirectToId={
                              AppRoutesEnum.UNAUTHORIZED
                            }
                          >
                            <UsersPage />
                          </ProtectedRoute>
                        )
                      }
                    },
                    handle: {
                      breadcrumb: 'Usuarios'
                    }
                  },
                  {
                    id: AppRoutesEnum.BUSINESS_CONFIG,
                    path: 'settings',
                    lazy: async () => {
                      const { ProtectedRoute } = await import(
                        '@/features/auth/components'
                      )
                      const { BusinessConfigPage } = await import(
                        '@/features/business-config/routes'
                      )
                      return {
                        element: (
                          <ProtectedRoute
                            allowedRoles={[UserRoleEnum.OWNER]}
                            unauthorizedRedirectToId={
                              AppRoutesEnum.UNAUTHORIZED
                            }
                          >
                            <BusinessConfigPage />
                          </ProtectedRoute>
                        )
                      }
                    },
                    handle: {
                      breadcrumb: 'Configuración'
                    }
                  },
                  {
                    id: AppRoutesEnum.AGENT_TRACES,
                    path: 'agent-traces',
                    lazy: async () => {
                      const { ProtectedRoute } = await import(
                        '@/features/auth/components'
                      )
                      const { AgentTracesPage } = await import(
                        '@/features/agent-traces/routes'
                      )
                      return {
                        element: (
                          <ProtectedRoute
                            allowedRoles={[UserRoleEnum.SUPERADMIN]}
                            unauthorizedRedirectToId={
                              AppRoutesEnum.UNAUTHORIZED
                            }
                          >
                            <AgentTracesPage />
                          </ProtectedRoute>
                        )
                      }
                    },
                    handle: {
                      breadcrumb: 'Trazas del agente'
                    }
                  },
                  {
                    id: AppRoutesEnum.ACCOUNT,
                    path: 'account',
                    lazy: async () => {
                      const { AccountPage } = await import(
                        '@/features/account/routes'
                      )
                      return { element: <AccountPage /> }
                    },
                    handle: {
                      breadcrumb: 'Mi cuenta'
                    }
                  }
                ]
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
            <p className="text-sm text-muted-foreground">
              Revisá el enlace o volvé a la agenda.
            </p>
          </main>
        )
      }
    ]
  }
])
