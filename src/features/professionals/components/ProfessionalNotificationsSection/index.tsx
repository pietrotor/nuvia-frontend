import {
  Alert,
  Badge,
  Button,
  Input,
  Skeleton,
  Smartphone
} from 'design-system-eduno'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { DetailPanel } from '@/components/DetailPanel'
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

import { PROFESSIONALS_COPY } from '../../constants'
import {
  useDisableProfessionalNotification,
  useProfessionalNotifications,
  useUpsertProfessionalNotification
} from '../../services'
import type {
  INotificationSubscription,
  IUpsertNotificationPayload
} from '../../types'

interface IProfessionalNotificationsSectionProps {
  professionalId: string
}

export const ProfessionalNotificationsSection = ({
  professionalId
}: IProfessionalNotificationsSectionProps) => {
  const copy = PROFESSIONALS_COPY.notifications
  const canWrite = useAuthStore(state => state.hasRole(UserRoleEnum.OWNER))
  const { countryCode, isReady } = useBusinessCountry()
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const query = useProfessionalNotifications({ id: professionalId })
  const upsert = useUpsertProfessionalNotification()
  const disable = useDisableProfessionalNotification()
  const [confirmDisable, setConfirmDisable] = useState(false)
  const [activationCode, setActivationCode] = useState<string | null>(null)

  const form = useForm<IUpsertNotificationPayload>({
    defaultValues: { displayName: '', phoneE164: null }
  })

  const subscription = query.data?.subscriptions[0] ?? null

  const submit = form.handleSubmit(async values => {
    if (!values.phoneE164) return

    try {
      const saved = await upsert.mutateAsync({
        id: professionalId,
        payload: {
          displayName: values.displayName.trim(),
          phoneE164: values.phoneE164
        }
      })
      setActivationCode(saved.activationCode)
      form.reset({ displayName: '', phoneE164: null })
      addSuccessNotification(copy.saved)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const onDisable = async () => {
    try {
      await disable.mutateAsync(professionalId)
      setActivationCode(null)
      setConfirmDisable(false)
      addSuccessNotification(copy.disabled)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }

  if (query.isLoading) {
    return (
      <DetailPanel title={copy.title} description={copy.description}>
        <div className="flex flex-col gap-3 px-5 pb-5" aria-busy="true">
          <span className="sr-only">{copy.loading}</span>
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-10 w-full" />
        </div>
      </DetailPanel>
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
            {PROFESSIONALS_COPY.retry}
          </Button>
        </div>
      </Alert>
    )
  }

  return (
    <DetailPanel title={copy.title} description={copy.description}>
      <div className="flex flex-col gap-4 px-5 pb-5">
        {query.data?.outboundBreakerOpen ? (
          <Alert variant="destructive">{copy.breaker}</Alert>
        ) : null}
        {query.data?.internalBudgetDegraded ? (
          <Alert>{copy.budget}</Alert>
        ) : null}

        {subscription ? (
          <ContactRow
            subscription={subscription}
            copy={copy}
            canWrite={canWrite}
            onDisable={() => setConfirmDisable(true)}
          />
        ) : (
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-medium text-foreground">
              {copy.emptyTitle}
            </p>
            <p className="text-pretty text-sm text-muted-foreground">
              {copy.emptyDescription}
            </p>
          </div>
        )}

        {activationCode ? (
          <ActivationCallout code={activationCode} copy={copy} />
        ) : null}

        {canWrite ? (
          <form
            noValidate
            className="mt-1 flex flex-col gap-4 border-t border-border pt-5"
            onSubmit={event => {
              event.preventDefault()
              void submit()
            }}
          >
            <p className="text-sm font-medium text-foreground">
              {subscription ? copy.formTitleChange : copy.formTitleAdd}
            </p>
            <Input
              id="professional-notification-name"
              label={copy.displayName}
              autoComplete="name"
              {...form.register('displayName', {
                required: MESSAGE_VALIDATION_ERRORS.required,
                minLength: {
                  value: 2,
                  message: MESSAGE_VALIDATION_ERRORS.tooShort(2)
                }
              })}
              disabled={upsert.isPending}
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
                      id="professional-notification-phone"
                      label={copy.phone}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      defaultCountry={countryCode}
                      disabled={upsert.isPending || isPhoneBlocked}
                      countrySelectorDisabled={isPhoneBlocked}
                      required
                      error={fieldState.error?.message}
                    />
                    <p className="text-xs text-muted-foreground">
                      {copy.phoneHint}
                    </p>
                  </div>
                )
              }}
            />

            <div>
              <Button
                type="submit"
                disabled={upsert.isPending}
                isLoading={upsert.isPending}
              >
                {copy.save}
              </Button>
            </div>
          </form>
        ) : null}

        <ConfirmDialog
          isOpen={confirmDisable}
          question={copy.disableQuestion}
          confirmLabel={copy.disableConfirm}
          variant="destructive"
          isPending={disable.isPending}
          onConfirm={() => void onDisable()}
          onClose={() => setConfirmDisable(false)}
        />
      </div>
    </DetailPanel>
  )
}

const ContactRow = ({
  subscription,
  copy,
  canWrite,
  onDisable
}: {
  subscription: INotificationSubscription
  copy: (typeof PROFESSIONALS_COPY)['notifications']
  canWrite: boolean
  onDisable: () => void
}) => (
  <div className="flex flex-wrap items-start justify-between gap-3">
    <div className="flex min-w-0 items-start gap-3">
      <span
        aria-hidden
        className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
      >
        <Smartphone className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground">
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

export const ContactStatusBadge = ({
  status,
  copy
}: {
  status: INotificationSubscription['contactStatus']
  copy: (typeof PROFESSIONALS_COPY)['notifications']
}) => {
  if (status === 'active') {
    return <Badge variant="success">{copy.active}</Badge>
  }
  if (status === 'paused') {
    return <Badge variant="secondary">{copy.paused}</Badge>
  }
  return <Badge variant="warning">{copy.pending}</Badge>
}

const ActivationCallout = ({
  code,
  copy
}: {
  code: string
  copy: (typeof PROFESSIONALS_COPY)['notifications']
}) => (
  <Alert>
    <p className="text-sm font-medium">{copy.activationTitle}</p>
    <p className="mt-1 text-base font-semibold tracking-[0.18em] text-foreground">
      {copy.activationCode(code)}
    </p>
    <p className="mt-1 text-xs text-muted-foreground">{copy.activationHint}</p>
  </Alert>
)
