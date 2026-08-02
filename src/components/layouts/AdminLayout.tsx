import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from 'design-system-eduno'
import { ADMIN_SIDEBAR_CONFIG } from '@/utils/constants/sidebar-config'

import { useBreadcrumbs } from '@/hooks'
import { useSidebarConfig } from '@/hooks/useSidebarConfig'

import { useAuthStore } from '@/features/auth/store'
import { SITE_NAME } from '@/config'

export const AdminLayout = () => {
  const { lastItem } = useBreadcrumbs()
  const { user } = useAuthStore()

  useEffect(() => {
    document.title = lastItem?.title
      ? `${lastItem.title} | ${SITE_NAME}`
      : SITE_NAME
  }, [lastItem])

  const sidebarConfig = useSidebarConfig(ADMIN_SIDEBAR_CONFIG as any)

  return (
    <main className="h-screen">
      <div className="flex h-full max-h-screen bg-white">
        <Sidebar
          routes={sidebarConfig.groups}
          smallLogo="/assets/images/logo.png"
          logo="/assets/images/logo_icon.png"
          avatar={{
            fallback: (user?.name?.slice(0, 2) || '').toUpperCase(), // Placeholder, cambiar cuando tengas datos del usuario
            name: `${user?.name} ${user?.lastName}`
          }}
        />
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="max-h-full w-full flex-1 overflow-y-auto md:p-6"
        >
          <Outlet />
        </motion.section>
      </div>
    </main>
  )
}
