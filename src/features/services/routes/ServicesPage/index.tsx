import { useCallback, useMemo, useState } from 'react'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { ResourceListPage } from '@/components/ResourceListPage'
import { useProfessionals } from '@/features/professionals'
import { useNotifications } from '@/hooks/useNotifications'
import { useResourceTable } from '@/hooks/useResourceTable'
import { useTradeVocabulary } from '@/hooks/useTradeVocabulary'
import { getApiError } from '@/utils/getApiError'

import { ServiceFormDrawer } from '../../components/ServiceFormDrawer'
import { SERVICES_COPY } from '../../constants'
import { useServiceColumns } from '../../hooks/useServiceColumns'
import { useServices, useUpdateService } from '../../services'
import type { IService } from '../../types'

export const ServicesPage = () => {
  const { servicesNav } = useTradeVocabulary()
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const servicesQuery = useServices()
  const professionalsQuery = useProfessionals()
  const updateMutation = useUpdateService()

  const [drawerService, setDrawerService] = useState<IService | null | undefined>(
    undefined
  )
  const [serviceToDeactivate, setServiceToDeactivate] = useState<IService | null>(
    null
  )

  const searchFields = useMemo(
    () => [(service: IService) => service.name],
    []
  )

  const sortAccessors = useMemo(
    () => ({
      name: (service: IService) => service.name.toLowerCase(),
      duration: (service: IService) => service.durationMinutes,
      price: (service: IService) => Number(service.price.amount)
    }),
    []
  )

  const { rows, configuration, sortableColumnIds } = useResourceTable({
    data: servicesQuery.data,
    searchFields,
    sortAccessors,
    searchLabel: SERVICES_COPY.searchLabel
  })

  const openCreate = useCallback(() => setDrawerService(null), [])
  const openEdit = useCallback((service: IService) => setDrawerService(service), [])
  const closeDrawer = useCallback(() => setDrawerService(undefined), [])

  const columns = useServiceColumns({
    onEdit: openEdit,
    onDeactivate: setServiceToDeactivate
  })

  const deactivate = async () => {
    if (!serviceToDeactivate) return

    try {
      await updateMutation.mutateAsync({
        id: serviceToDeactivate.id,
        payload: { isActive: false }
      })
      addSuccessNotification(SERVICES_COPY.deactivated)
      setServiceToDeactivate(null)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }

  return (
    <ResourceListPage
      title={servicesNav}
      description={SERVICES_COPY.description}
      addLabel={SERVICES_COPY.add}
      onAdd={openCreate}
      isCatalogueEmpty={(servicesQuery.data?.length ?? 0) === 0}
      empty={{
        title: SERVICES_COPY.emptyTitle,
        description: SERVICES_COPY.emptyDescription,
        actionLabel: SERVICES_COPY.add
      }}
      loadError={servicesQuery.error ? SERVICES_COPY.loadError : null}
      retryLabel={SERVICES_COPY.retry}
      onRetry={() => void servicesQuery.refetch()}
      data={rows}
      columns={columns}
      configuration={configuration}
      sortableColumnIds={sortableColumnIds}
      isLoading={servicesQuery.isLoading}
      isFetching={servicesQuery.isFetching}
      onRowClick={openEdit}
    >
      {drawerService !== undefined ? (
        <ServiceFormDrawer
          service={drawerService}
          professionals={professionalsQuery.data ?? []}
          onClose={closeDrawer}
        />
      ) : null}

      <ConfirmDialog
        isOpen={Boolean(serviceToDeactivate)}
        question={
          serviceToDeactivate
            ? SERVICES_COPY.deactivateQuestion(serviceToDeactivate.name)
            : ''
        }
        confirmLabel={SERVICES_COPY.deactivateConfirm}
        variant="destructive"
        isPending={updateMutation.isPending}
        onConfirm={() => void deactivate()}
        onClose={() => setServiceToDeactivate(null)}
      />
    </ResourceListPage>
  )
}
