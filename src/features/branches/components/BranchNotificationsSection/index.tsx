import {
  Alert,
  Badge,
  Button,
  EmptyState,
  Input,
  Skeleton
} from 'design-system-eduno'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { DetailSection } from '@/components/DetailSection'
import { PhoneE164Field } from '@/components/PhoneE164Field'
import { useAuthStore } from '@/features/auth/store'
import { UserRoleEnum } from '@/features/auth/types'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'
import {
  MESSAGE_VALIDATION_ERRORS,
  validateRequiredPhoneE164
} from '@/utils/validations'

import { BRANCHES_COPY } from '../../constants'
import {
  useAddBranchNotificationObserver,
  useBranchNotifications,
  useDisableBranchNotificationObserver
} from '../../services'
import type {
  INotificationSubscription,
  IUpsertNotificationPayload
} from '../../types'

interface IBranchNotificationsSectionProps {
  branchId: string
}

export const BranchNotificationsSection = ({
  branchId
}: IBranchNotificationsSectionProps) => {
  const copy = BRANCHES_COPY.notifications
  const canWrite = useAuthStore(state => state.hasRole(UserRoleEnum.OWNER))
  const { countryCode, isReady } = useBusinessCountry()
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const query = useBranchNotifications({ id: branchId })
  const addObserver = useAddBranchNotificationObserver()
  const disable = useDisableBranchNotificationObserver()
  const [toRemove, setToRemove] = useState<INotificationSubscription | null>(
    null
  )
  const [activation, setActivation] = useState<INotificationSubscription | null>(
    null
  )

  const form = useForm<IUpsertNotificationPayload>({
    defaultValues: { displayName: '', phoneE164: null }
  })

  const subscriptions = query.data?.subscriptions ?? []
  const atLimit = subscriptions.length >= 3

  const submit = form.handleSubmit(async values => {
    if (!values.phoneE164) return

    try {
      const saved = await addObserver.mutateAsync({
        branchId,
        payload: {
          displayName: values.displayName.trim(),
          phoneE164: values.phoneE164
        }
      })
      setActivation(saved.activationCode ? saved : null)
      form.reset({ displayName: '', phoneE164: null })
      addSuccessNotification(copy.added)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const onDisable = async () => {
    if (!toRemove) return
    try {
      await disable.mutateAsync({
        branchId,
        subscriptionId: toRemove.subscriptionId
      })
      if (activation?.subscriptionId === toRemove.subscriptionId) {
        setActivation(null)
      }
      setToRemove(null)
      addSuccessNotification(copy.disabled)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }

  if (query.isLoading) {
    return (
      <div className="flex max-w-2xl flex-col gap-4" aria-busy="true">
        <span className="sr-only">{copy.loading}</span>
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-20 w-full" />
      </div>
    )
  }

  if (query.error) {
    return (
      <Alert variant="destructive">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span>{copy.loadError}</span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => void query.refetch()}
          >
            {BRANCHES_COPY.retry}
          </Button>
        </div>
      </Alert>
    )
  }

  return (
    <div className="flex max-w-2xl flex-col gap-8">
      {query.data?.outboundBreakerOpen ? (
        <Alert variant="destructive">{copy.breaker}</Alert>
      ) : null}
      {query.data?.internalBudgetDegraded ? (
        <Alert>{copy.budget}</Alert>
      ) : null}

      <DetailSection title={copy.title} count={subscriptions.length}>
        <p className="text-sm text-muted-foreground">{copy.description}</p>

        {subscriptions.length === 0 ? (
          <EmptyState
            title={copy.emptyTitle}
            description={copy.emptyDescription}
          />
        ) : (
          <ul className="divide-y divide-border">
            {subscriptions.map(subscription => (
              <li key={subscription.subscriptionId}>
                <ContactRow
                  subscription={subscription}
                  copy={copy}
                  canWrite={canWrite}
                  onDisable={() => setToRemove(subscription)}
                />
              </li>
            ))}
          </ul>
        )}

        {activation?.activationCode ? (
          <Alert>
            <p className="text-sm font-medium">{copy.activationTitle}</p>
            <p className="mt-1 text-base font-semibold tracking-[0.18em] text-foreground">
              {copy.activationCode(activation.activationCode)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {copy.activationHint}
            </p>
          </Alert>
        ) : null}
      </DetailSection>

      {canWrite && atLimit ? (
        <p className="text-sm text-muted-foreground">{copy.limitReached}</p>
      ) : null}

      {canWrite && !atLimit ? (
        <form
          noValidate
          className="flex flex-col gap-4"
          onSubmit={event => {
            event.preventDefault()
            void submit()
          }}
        >
          <Input
            id="branch-notification-name"
            label={copy.displayName}
            autoComplete="name"
            {...form.register('displayName', {
              required: MESSAGE_VALIDATION_ERRORS.required,
              minLength: {
                value: 2,
                message: MESSAGE_VALIDATION_ERRORS.tooShort(2)
              }
            })}
            disabled={addObserver.isPending}
            error={form.formState.errors.displayName?.message}
            hasError={Boolean(form.formState.errors.displayName)}
          />

          <Controller
            control={form.control}
            name="phoneE164"
            rules={{
              required: MESSAGE_VALIDATION_ERRORS.required,
              validate: validateRequiredPhoneE164
            }}
            render={({ field, fieldState }) => {
              const isPhoneBlocked = !isReady && !field.value

              return (
                <div className="flex flex-col gap-2">
                  <PhoneE164Field
                    id="branch-notification-phone"
                    label={copy.phone}
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    defaultCountry={countryCode}
                    disabled={addObserver.isPending || isPhoneBlocked}
                    countrySelectorDisabled={isPhoneBlocked}
                    required
                    error={fieldState.error?.message}
                  />
                  <p className="text-xs text-muted-foreground">{copy.phoneHint}</p>
                </div>
              )
            }}
          />

          <div>
            <Button
              type="submit"
              disabled={addObserver.isPending}
              isLoading={addObserver.isPending}
            >
              {copy.add}
            </Button>
          </div>
        </form>
      ) : null}

      <ConfirmDialog
        isOpen={Boolean(toRemove)}
        question={toRemove ? copy.disableQuestion(toRemove.displayName) : ''}
        confirmLabel={copy.disableConfirm}
        variant="destructive"
        isPending={disable.isPending}
        onConfirm={() => void onDisable()}
        onClose={() => setToRemove(null)}
      />
    </div>
  )
}

const ContactRow = ({
  subscription,
  copy,
  canWrite,
  onDisable
}: {
  subscription: INotificationSubscription
  copy: (typeof BRANCHES_COPY)['notifications']
  canWrite: boolean
  onDisable: () => void
}) => (
  <div className="flex flex-wrap items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
    <div className="min-w-0">
      <p className="text-base font-semibold text-foreground">
        {subscription.displayName}
      </p>
      <p className="text-sm tabular-nums text-muted-foreground">
        {subscription.maskedPhone}
      </p>
      {subscription.latestDelivery ? (
        <p className="mt-1 text-xs text-muted-foreground">
          {copy.delivery[subscription.latestDelivery.status]}
        </p>
      ) : null}
    </div>
    <div className="flex flex-wrap items-center gap-2">
      <ContactStatusBadge status={subscription.contactStatus} copy={copy} />
      {canWrite ? (
        <Button type="button" size="sm" variant="outline" onClick={onDisable}>
          {copy.disable}
        </Button>
      ) : null}
    </div>
  </div>
)

const ContactStatusBadge = ({
  status,
  copy
}: {
  status: INotificationSubscription['contactStatus']
  copy: (typeof BRANCHES_COPY)['notifications']
}) => {
  if (status === 'active') {
    return <Badge variant="success">{copy.active}</Badge>
  }
  if (status === 'paused') {
    return <Badge variant="secondary">{copy.paused}</Badge>
  }
  return <Badge variant="warning">{copy.pending}</Badge>
}
