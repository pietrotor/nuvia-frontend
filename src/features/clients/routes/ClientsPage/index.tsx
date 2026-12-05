import { useCallback, useState } from 'react'

import { ResourceListPage } from '@/components/ResourceListPage'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { usePagination } from '@/hooks/usePagination'
import { useTradeVocabulary } from '@/hooks/useTradeVocabulary'
import { routerManager } from '@/routes'
import { AppRoutesEnum } from '@/utils/constants/routes'

import { ClientFormDrawer } from '../../components/ClientFormDrawer'
import { CLIENTS_COPY } from '../../constants'
import { useClientColumns } from '../../hooks/useClientColumns'
import { useClients } from '../../services'
import type { IClient } from '../../types'

export const ClientsPage = () => {
  const { clientsNav } = useTradeVocabulary()
  const { countryCode } = useBusinessCountry()
  const { values, filters } = usePagination()
  const clientsQuery = useClients({
    params: {
      search: values.querySearch || undefined,
      limit: values.rowsPerPage,
      offset: values.offset
    }
  })

  const [drawerClientId, setDrawerClientId] = useState<string | null | undefined>(
    undefined
  )

  const openCreate = useCallback(() => setDrawerClientId(null), [])
  const openEdit = useCallback(
    (client: IClient) => setDrawerClientId(client.id),
    []
  )
  const openDetail = useCallback(
    (client: IClient) =>
      routerManager.to({
        name: AppRoutesEnum.CLIENT_DETAIL,
        params: { clientId: client.id }
      }),
    []
  )
  const closeDrawer = useCallback(() => setDrawerClientId(undefined), [])

  const columns = useClientColumns({ onEdit: openEdit, businessCountry: countryCode })

  const configuration = {
    searchLabel: CLIENTS_COPY.searchLabel,
    search: {
      query: values.query,
      onSearch: filters.onChangeQuery,
      onClearSearch: () => filters.onChangeQuery('')
    },
    pagination: {
      currentPage: values.currentPage,
      rowsPerPage: values.rowsPerPage,
      total: clientsQuery.data?.total ?? 0,
      onChangePage: filters.onChangePage,
      onChangeRows: filters.onChangeRows
    }
  }

  const total = clientsQuery.data?.total ?? 0
  const hasSearch = Boolean(values.querySearch.trim())

  return (
    <ResourceListPage
      title={clientsNav}
      description={CLIENTS_COPY.description}
      addLabel={CLIENTS_COPY.add}
      onAdd={openCreate}
      isCatalogueEmpty={total === 0 && !hasSearch}
      empty={{
        title: CLIENTS_COPY.emptyTitle,
        description: CLIENTS_COPY.emptyDescription,
        actionLabel: CLIENTS_COPY.add
      }}
      loadError={clientsQuery.error ? CLIENTS_COPY.loadError : null}
      retryLabel={CLIENTS_COPY.retry}
      onRetry={() => void clientsQuery.refetch()}
      data={clientsQuery.data?.data ?? []}
      columns={columns}
      configuration={configuration}
      isLoading={clientsQuery.isLoading}
      isFetching={clientsQuery.isFetching}
      onRowClick={openDetail}
    >
      {drawerClientId !== undefined ? (
        <ClientFormDrawer clientId={drawerClientId} onClose={closeDrawer} />
      ) : null}
    </ResourceListPage>
  )
}
