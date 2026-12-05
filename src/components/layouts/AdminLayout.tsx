import { motion } from 'framer-motion'
import { useEffect, useMemo } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from 'design-system-eduno'
import {
  getPanelSessionActions,
  getPanelSidebarConfig
} from '@/utils/constants/sidebar-config'

import { ErrorBoundary } from '@/components/ErrorBoundary'
import { PageErrorBoundary } from '@/components/PageErrorBoundary'
import { useBreadcrumbs } from '@/hooks'
import { useSidebarConfig } from '@/hooks/useSidebarConfig'
import { useTradeVocabulary } from '@/hooks/useTradeVocabulary'

import { useLogout } from '@/features/auth/hooks'
import { useAuthStore } from '@/features/auth/store'
import { SubscriptionAlert } from '@/features/subscription/components/SubscriptionAlert'
import { useMySubscription } from '@/features/subscription/services'
import { SITE_NAME } from '@/config'

import { AdminMobileNav } from './AdminMobileNav'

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

  const vocabulary = useTradeVocabulary()
  const sidebarConfig = useSidebarConfig(
    getPanelSidebarConfig({
      clients: vocabulary.clientsNav,
      professionals: vocabulary.professionalsNav,
      services: vocabulary.servicesNav
    })
  )

  const logout = useLogout()
  const sessionActions = useMemo(() => getPanelSessionActions(logout), [logout])

  const avatar = {
    fallback: (user?.name?.slice(0, 2) || '').toUpperCase(),
    name: user?.name,
    email: user?.email
  }

  return (
    <main className="flex h-dvh flex-col bg-canvas">
      <AdminMobileNav
        groups={sidebarConfig.groups}
        actions={sessionActions}
        avatar={avatar}
      />

      <div className="flex min-h-0 flex-1">
        <div className="hidden shrink-0 lg:flex">
          <Sidebar
            sections={sidebarConfig.groups}
            actions={sessionActions}
            smallLogo="/assets/images/logo.png"
            logo="/assets/images/logo_icon.png"
            avatar={avatar}
          />
        </div>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="flex min-h-0 w-full flex-1 flex-col overflow-y-auto md:p-6"
        >
          {subscriptionQuery.data ? (
            // A banner about the plan is never worth taking the shell down for.
            <ErrorBoundary fallback={() => null}>
              <SubscriptionAlert
                subscription={subscriptionQuery.data}
                className="px-4 pt-4 md:mb-4 md:px-0 md:pt-0"
              />
            </ErrorBoundary>
          ) : null}
          <PageErrorBoundary>
            <Outlet />
          </PageErrorBoundary>
        </motion.section>
      </div>
    </main>
  )
}
