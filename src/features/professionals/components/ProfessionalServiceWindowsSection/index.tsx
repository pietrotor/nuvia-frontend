import { useMemo } from 'react'

import { DetailPanel } from '@/components/DetailPanel'
import {
  useBranchServices,
  useProfessionalServiceWindows,
  type IBranchProfessionalServiceWindow
} from '@/features/branches'
import { useServices, type IService } from '@/features/services'
import type { TWeeklyHours } from '@/types/schedule.types'

import { PROFESSIONALS_COPY } from '../../constants'
import { ServiceWindowRow } from '../ServiceWindowRow'

interface IProfessionalServiceWindowsSectionProps {
  branchId: string
  professionalId: string
  baselineHours: TWeeklyHours
}

interface IServiceWindowItem {
  service: IService
  window: IBranchProfessionalServiceWindow | null
}

export const ProfessionalServiceWindowsSection = ({
  branchId,
  professionalId,
  baselineHours
}: IProfessionalServiceWindowsSectionProps) => {
  const servicesQuery = useServices()
  const branchServicesQuery = useBranchServices({ branchId })
  const windowsQuery = useProfessionalServiceWindows({
    branchId,
    professionalId
  })

  const items = useMemo<IServiceWindowItem[]>(() => {
    const offeredAtBranch = new Set(
      (branchServicesQuery.data ?? [])
        .filter(offer => offer.isActive)
        .map(offer => offer.serviceId)
    )
    const windowsByService = new Map(
      (windowsQuery.data ?? [])
        .filter(window => window.isActive)
        .map(window => [window.serviceId, window])
    )

    return (servicesQuery.data ?? [])
      .filter(
        service =>
          service.isActive &&
          service.professionalIds.includes(professionalId) &&
          offeredAtBranch.has(service.id)
      )
      .map(service => ({
        service,
        window: windowsByService.get(service.id) ?? null
      }))
  }, [
    branchServicesQuery.data,
    professionalId,
    servicesQuery.data,
    windowsQuery.data
  ])

  const isLoading =
    servicesQuery.isLoading ||
    branchServicesQuery.isLoading ||
    windowsQuery.isLoading

  return (
    <DetailPanel
      title={PROFESSIONALS_COPY.detail.serviceWindows}
      description={PROFESSIONALS_COPY.detail.serviceWindowsDescription}
      count={isLoading ? undefined : items.length}
    >
      <div className="px-5 pb-5">
        {isLoading ? (
          <div aria-busy="true" className="flex flex-col gap-3">
            <span className="sr-only">
              {PROFESSIONALS_COPY.detail.serviceWindowsLoading}
            </span>
            <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
            <div className="h-4 w-3/5 animate-pulse rounded bg-muted" />
          </div>
        ) : items.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {PROFESSIONALS_COPY.detail.serviceWindowsEmpty}
          </p>
        ) : (
          <ul className="flex flex-col">
            {items.map(item => (
              <ServiceWindowRow
                key={item.service.id}
                branchId={branchId}
                professionalId={professionalId}
                service={item.service}
                window={item.window}
                baselineHours={baselineHours}
              />
            ))}
          </ul>
        )}
      </div>
    </DetailPanel>
  )
}
