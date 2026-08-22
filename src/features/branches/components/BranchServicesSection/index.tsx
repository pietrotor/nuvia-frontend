import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Selector
} from 'design-system-eduno'
import { useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { StatusBadge } from '@/components/StatusBadge'
import { MoneyCell } from '@/components/table-cells'
import { useServices, type IService } from '@/features/services'
import { useNotifications } from '@/hooks/useNotifications'
import { formatMoney } from '@/utils/formatMoney'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS, PATTERNS } from '@/utils/validations'

import { BRANCHES_COPY } from '../../constants'
import {
  useBranchServices,
  useOfferServiceAtBranch,
  useRemoveServiceFromBranch
} from '../../services'
import type { IBranchServiceOffer, IOfferServiceFormValues } from '../../types'
import { BranchRowsSkeleton } from '../BranchRowsSkeleton'

interface IBranchServiceRow {
  offer: IBranchServiceOffer
  service: IService
}

interface IBranchServicesSectionProps {
  branchId: string
}

export const BranchServicesSection = ({
  branchId
}: IBranchServicesSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const servicesQuery = useServices()
  const branchServicesQuery = useBranchServices({ branchId })
  const offerMutation = useOfferServiceAtBranch()
  const removeMutation = useRemoveServiceFromBranch()

  const [serviceToRemove, setServiceToRemove] = useState<IBranchServiceRow | null>(
    null
  )

  const form = useForm<IOfferServiceFormValues>({
    defaultValues: {
      serviceId: '',
      priceOverride: ''
    }
  })

  const rows = useMemo<IBranchServiceRow[]>(() => {
    const servicesById = new Map(
      (servicesQuery.data ?? []).map(service => [service.id, service])
    )

    return (branchServicesQuery.data ?? []).flatMap(offer => {
      const service = servicesById.get(offer.serviceId)
      if (!service) return []

      return [{ offer, service }]
    })
  }, [branchServicesQuery.data, servicesQuery.data])

  const offeredServiceIds = useMemo(
    () => new Set(rows.map(row => row.service.id)),
    [rows]
  )

  const availableServices = useMemo(
    () =>
      (servicesQuery.data ?? []).filter(
        service => service.isActive && !offeredServiceIds.has(service.id)
      ),
    [offeredServiceIds, servicesQuery.data]
  )

  const serviceOptions = useMemo(
    () =>
      availableServices.map(service => ({
        value: service.id,
        label: service.name
      })),
    [availableServices]
  )

  const offer = form.handleSubmit(async values => {
    try {
      const priceOverride = values.priceOverride.trim()

      await offerMutation.mutateAsync({
        branchId,
        serviceId: values.serviceId,
        payload: {
          priceOverride: priceOverride || null
        }
      })
      addSuccessNotification(BRANCHES_COPY.services.offered)
      form.reset({ serviceId: '', priceOverride: '' })
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const remove = async () => {
    if (!serviceToRemove) return

    try {
      await removeMutation.mutateAsync({
        branchId,
        serviceId: serviceToRemove.service.id
      })
      addSuccessNotification(BRANCHES_COPY.services.removed)
      setServiceToRemove(null)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }

  const isOfferPending = offerMutation.isPending
  const isLoading = branchServicesQuery.isLoading || servicesQuery.isLoading

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {BRANCHES_COPY.services.title}
          </CardTitle>
          <CardDescription>{BRANCHES_COPY.services.description}</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-6">
          {isLoading ? (
            <div aria-busy="true">
              <BranchRowsSkeleton />
            </div>
          ) : rows.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {BRANCHES_COPY.services.empty}
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {rows.map(row => (
                <li
                  key={row.offer.serviceId}
                  className="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">
                      {row.service.name}
                    </p>
                    <div className="mt-0.5 text-sm text-muted-foreground">
                      {row.offer.priceOverride ? (
                        <span className="tabular-nums">
                          {formatMoney({
                            amount: row.offer.priceOverride,
                            symbol: row.service.price.symbol
                          })}
                        </span>
                      ) : (
                        <MoneyCell price={row.service.price} />
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <StatusBadge isActive={row.offer.isActive} />
                    {row.offer.isActive ? (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => setServiceToRemove(row)}
                      >
                        {BRANCHES_COPY.services.remove}
                      </Button>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {availableServices.length > 0 ? (
            <form
              noValidate
              onSubmit={event => {
                event.preventDefault()
                void offer()
              }}
              className="flex flex-col gap-4 border-t border-border pt-6"
            >
              <p className="text-sm font-medium">{BRANCHES_COPY.services.offer}</p>

              <Controller
                control={form.control}
                name="serviceId"
                rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
                render={({ field, fieldState }) => (
                  <Selector
                    label={BRANCHES_COPY.fields.service}
                    options={serviceOptions}
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isOfferPending}
                    hasError={Boolean(fieldState.error)}
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                control={form.control}
                name="priceOverride"
                rules={{
                  pattern: {
                    value: PATTERNS.optionalDecimalMoney,
                    message: MESSAGE_VALIDATION_ERRORS.invalidField
                  }
                }}
                render={({ field, fieldState }) => (
                  <Input
                    id="branch-service-price"
                    label={BRANCHES_COPY.fields.priceOverride}
                    {...field}
                    disabled={isOfferPending}
                    placeholder="140.00"
                    description={BRANCHES_COPY.services.catalogPrice}
                    error={fieldState.error?.message}
                    hasError={Boolean(fieldState.error)}
                  />
                )}
              />

              <div className="flex justify-end">
                <Button
                  type="submit"
                  isLoading={isOfferPending}
                  disabled={isOfferPending}
                >
                  {BRANCHES_COPY.services.offer}
                </Button>
              </div>
            </form>
          ) : null}
        </CardContent>
      </Card>

      <ConfirmDialog
        isOpen={Boolean(serviceToRemove)}
        question={
          serviceToRemove
            ? BRANCHES_COPY.services.removeQuestion(serviceToRemove.service.name)
            : ''
        }
        confirmLabel={BRANCHES_COPY.services.removeConfirm}
        variant="destructive"
        isPending={removeMutation.isPending}
        onConfirm={() => void remove()}
        onClose={() => setServiceToRemove(null)}
      />
    </>
  )
}
