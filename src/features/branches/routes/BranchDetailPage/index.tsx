import {
  Alert,
  Button,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from 'design-system-eduno'
import { useParams } from 'react-router-dom'

import { DetailHeader } from '@/components/DetailHeader'
import { routerManager } from '@/routes'
import { AppRoutesEnum } from '@/utils/constants/routes'

import { BranchNotificationsSection } from '../../components/BranchNotificationsSection'
import { BranchDataSection } from '../../components/BranchDataSection'
import { BranchHoursSection } from '../../components/BranchHoursSection'
import { BranchServicesSection } from '../../components/BranchServicesSection'
import { BranchTeamSection } from '../../components/BranchTeamSection'
import { BRANCHES_COPY } from '../../constants'
import { useBranch } from '../../services'
import { BranchDetailSkeleton } from './Skeleton'

export const BranchDetailPage = () => {
  const { branchId } = useParams<{ branchId: string }>()
  const branchQuery = useBranch({ id: branchId ?? null })

  return (
    <div className="flex flex-col gap-4 p-4 md:p-0">
      <DetailHeader
        backLabel={BRANCHES_COPY.backToList}
        onBack={() => routerManager.to({ name: AppRoutesEnum.BRANCHES })}
        title={branchQuery.data?.name ?? BRANCHES_COPY.title}
        meta={BRANCHES_COPY.detailDescription}
      />

      {branchQuery.error ? (
        <Alert variant="destructive">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>{BRANCHES_COPY.detailLoadError}</span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => void branchQuery.refetch()}
            >
              {BRANCHES_COPY.retry}
            </Button>
          </div>
        </Alert>
      ) : branchQuery.isLoading || !branchQuery.data || !branchId ? (
        <div aria-busy="true">
          <span className="sr-only">{BRANCHES_COPY.loadingDetail}</span>
          <BranchDetailSkeleton />
        </div>
      ) : (
        <Tabs defaultValue="data" className="flex flex-col gap-4">
          <TabsList>
            <TabsTrigger value="data">{BRANCHES_COPY.tabs.data}</TabsTrigger>
            <TabsTrigger value="hours">{BRANCHES_COPY.tabs.hours}</TabsTrigger>
            <TabsTrigger value="team">{BRANCHES_COPY.tabs.team}</TabsTrigger>
            <TabsTrigger value="services">
              {BRANCHES_COPY.tabs.services}
            </TabsTrigger>
            <TabsTrigger value="notifications">
              {BRANCHES_COPY.tabs.notifications}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="data">
            <BranchDataSection branch={branchQuery.data} />
          </TabsContent>

          <TabsContent value="hours">
            <BranchHoursSection branch={branchQuery.data} />
          </TabsContent>

          <TabsContent value="team">
            <BranchTeamSection branchId={branchId} />
          </TabsContent>

          <TabsContent value="services">
            <BranchServicesSection branchId={branchId} />
          </TabsContent>

          <TabsContent value="notifications">
            <BranchNotificationsSection branchId={branchId} />
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
