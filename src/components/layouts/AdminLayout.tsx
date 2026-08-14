import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from 'design-system-eduno'
import { PANEL_SIDEBAR_CONFIG } from '@/utils/constants/sidebar-config'

import { ErrorBoundary } from '@/components/ErrorBoundary'
import { PageErrorBoundary } from '@/components/PageErrorBoundary'
import { useBreadcrumbs } from '@/hooks'
import { useSidebarConfig } from '@/hooks/useSidebarConfig'

import { useAuthStore } from '@/features/auth/store'
import { SubscriptionAlert } from '@/features/subscription/components/SubscriptionAlert'
import { useMySubscription } from '@/features/subscription/services'
import { SITE_NAME } from '@/config'

export const AdminLayout = () => {
  const { lastItem } = useBreadcrumbs()
  const { user } = useAuthStore()
  const subscriptionQuery = useMySubscription({
    config: {
      enabled: Boolean(user) && user?.role !== 'superadmin'
    }
  })

  useEffect(() => {
    document.title = lastItem?.title
      ? `${lastItem.title} | ${SITE_NAME}`
      : SITE_NAME
  }, [lastItem])

  const sidebarConfig = useSidebarConfig(PANEL_SIDEBAR_CONFIG)

  // The Sidebar takes a flat list where a parent entry carries its children in `items`,
  // so every configured group becomes one collapsible entry.
  const sidebarRoutes = sidebarConfig.groups.map(group => ({
    title: group.title,
    icon: group.icon,
    items: group.routes
  }))

  return (
    <main className="h-screen">
      <div className="flex h-full max-h-screen bg-white">
        <Sidebar
          routes={sidebarRoutes}
          smallLogo="/assets/images/logo.png"
          logo="/assets/images/logo_icon.png"
          avatar={{
            fallback: (user?.name?.slice(0, 2) || '').toUpperCase()
          }}
        />
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="max-h-full w-full flex-1 overflow-y-auto md:p-6"
        >
          {subscriptionQuery.data ? (
            <div className="mb-4 px-4 md:px-0">
              {/* A banner about the plan is never worth taking the shell down for. */}
              <ErrorBoundary fallback={() => null}>
                <SubscriptionAlert subscription={subscriptionQuery.data} />
              </ErrorBoundary>
            </div>
          ) : null}
          <PageErrorBoundary>
            <Outlet />
          </PageErrorBoundary>
        </motion.section>
      </div>
    </main>
  )
}
