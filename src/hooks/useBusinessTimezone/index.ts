import { useCurrentTenant } from '@/features/tenants'

// Used until the tenant answers, so an hour is never rendered in the browser zone
// by accident: Bolivia is the market and every demo business lives here.
export const FALLBACK_TIMEZONE = 'America/La_Paz'

/**
 * IANA zone every hour in the panel is rendered in. It belongs to the business, not
 * to the device: the receptionist may open the panel from another country.
 */
export const useBusinessTimezone = (): string => {
  const { data: tenant } = useCurrentTenant()
  return tenant?.timezone || FALLBACK_TIMEZONE
}
