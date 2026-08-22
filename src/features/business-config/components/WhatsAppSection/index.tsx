import { Badge, Button, Skeleton } from 'design-system-eduno'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { PhoneDisplay } from '@/components/PhoneDisplay'
import { PhoneE164Field } from '@/components/PhoneE164Field'
import { StatusBadge } from '@/components/StatusBadge'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { BUSINESS_CONFIG_COPY } from '../../constants'
import { useWhatsAppLinking } from '../../hooks/useWhatsAppLinking'
import { useUpdateBusinessConfig } from '../../services'
import { SettingsSectionEnum } from '../../types'
import type {
  ISettingsSectionProps,
  IWhatsAppFormValues
} from '../../types'
import { SettingsField } from '../SettingsField'
import { SettingsPanel } from '../SettingsPanel'
import { SettingsSaveBar } from '../SettingsSaveBar'
import { toQrSrc } from './utils/toQrSrc'
import { toWhatsAppFormValues } from './utils/toWhatsAppFormValues'

export const WhatsAppSection = ({ config }: ISettingsSectionProps) => {
  const { fields, sections, whatsappLink } = BUSINESS_CONFIG_COPY
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const { countryCode, isReady } = useBusinessCountry()
  const updateMutation = useUpdateBusinessConfig()
  const [confirmDisconnect, setConfirmDisconnect] = useState(false)

  const linking = useWhatsAppLinking({ enabled: true })

  const form = useForm<IWhatsAppFormValues>({
    defaultValues: toWhatsAppFormValues(config),
    values: toWhatsAppFormValues(config)
  })

  const submit = form.handleSubmit(async values => {
    if (!form.formState.dirtyFields.whatsappPhone) return

    try {
      await updateMutation.mutateAsync({
        whatsappPhone: values.whatsappPhone
      })
      form.reset(values)
      addSuccessNotification(BUSINESS_CONFIG_COPY.saved)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const isPending = updateMutation.isPending
  const showPhoneForm = !linking.connected
  const qrImage = toQrSrc(linking.qr?.qrBase64)

  return (
    <>
      <SettingsPanel
        title={sections[SettingsSectionEnum.WHATSAPP].title}
        description={sections[SettingsSectionEnum.WHATSAPP].description}
        onSubmit={showPhoneForm ? () => void submit() : undefined}
        footer={
          showPhoneForm ? (
            <SettingsSaveBar
              isDirty={form.formState.isDirty}
              isPending={isPending}
              onDiscard={() => form.reset()}
            />
          ) : undefined
        }
      >
        <SettingsField
          label={fields.whatsappStatus.label}
          hint={
            linking.connected
              ? undefined
              : linking.configured
                ? BUSINESS_CONFIG_COPY.whatsappBanner.needsRelinkDescription
                : BUSINESS_CONFIG_COPY.whatsappBanner.description
          }
        >
          {linking.isStatusLoading ? (
            <Skeleton className="h-6 w-28" />
          ) : linking.isStatusError ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-destructive">
                {linking.statusErrorMessage ?? BUSINESS_CONFIG_COPY.loadError}
              </span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={linking.refetchStatus}
              >
                {BUSINESS_CONFIG_COPY.retry}
              </Button>
            </div>
          ) : linking.connected ? (
            <StatusBadge
              isActive
              activeLabel={BUSINESS_CONFIG_COPY.whatsappConnected}
            />
          ) : linking.configured ? (
            <Badge variant="warning">{whatsappLink.needsRelink}</Badge>
          ) : (
            <StatusBadge
              isActive={false}
              inactiveLabel={BUSINESS_CONFIG_COPY.whatsappDisconnected}
            />
          )}
        </SettingsField>

        {linking.connected ? (
          <SettingsField label={whatsappLink.connectedPhoneLabel}>
            <PhoneDisplay
              phoneE164={linking.status?.phoneNumber ?? config.whatsappPhone}
              businessCountry={countryCode}
              className="text-sm text-foreground"
            />
          </SettingsField>
        ) : (
          <Controller
            control={form.control}
            name="whatsappPhone"
            render={({ field, fieldState }) => {
              const isPhoneBlocked = !isReady && !field.value

              return (
                <SettingsField
                  htmlFor="config-whatsapp-phone"
                  label={fields.whatsappPhone.label}
                  hint={fields.whatsappPhone.hint}
                >
                  <PhoneE164Field
                    id="config-whatsapp-phone"
                    label=""
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    defaultCountry={countryCode}
                    disabled={
                      isPending || linking.phase === 'pairing' || isPhoneBlocked
                    }
                    countrySelectorDisabled={isPhoneBlocked}
                    error={fieldState.error?.message}
                  />
                </SettingsField>
              )
            }}
          />
        )}

        {linking.connected ? (
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setConfirmDisconnect(true)}
              disabled={linking.isDisconnecting}
            >
              {whatsappLink.disconnect}
            </Button>
          </div>
        ) : linking.phase === 'pairing' ? (
          <SettingsField
            label={fields.whatsappQr.label}
            hint={whatsappLink.pairingHint}
          >
            <div className="flex flex-col gap-4">
              <ol className="list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
                {whatsappLink.steps.map(step => (
                  <li key={step}>{step}</li>
                ))}
              </ol>

              <div className="flex justify-center sm:justify-start">
                {qrImage ? (
                  <img
                    src={qrImage}
                    alt={whatsappLink.qrAriaLabel}
                    width={220}
                    height={220}
                    className="size-[220px] rounded-md bg-white p-2"
                  />
                ) : (
                  // The frame and the three finder squares of a QR, so the wait looks
                  // like a code arriving and not like a broken image.
                  <div
                    aria-busy="true"
                    aria-label={whatsappLink.qrLoading}
                    role="status"
                    className="grid size-[220px] grid-cols-2 grid-rows-2 gap-3 rounded-md border border-border bg-white p-4"
                  >
                    {[0, 1, 2].map(index => (
                      <Skeleton
                        key={index}
                        className="size-14 rounded-md"
                        style={{ animationDelay: `${index * 150}ms` }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {linking.qr?.pairingCode ? (
                <p className="text-sm text-muted-foreground">
                  {whatsappLink.pairingCodeLabel}:{' '}
                  <span className="font-medium text-foreground">
                    {linking.qr.pairingCode}
                  </span>
                </p>
              ) : null}

              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => void linking.refreshQr()}
                  isLoading={linking.isRefreshingQr}
                  disabled={linking.isRefreshingQr}
                >
                  {whatsappLink.refreshQr}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={linking.cancelPairing}
                  disabled={linking.isRefreshingQr}
                >
                  {whatsappLink.cancelPairing}
                </Button>
              </div>
            </div>
          </SettingsField>
        ) : (
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              onClick={() => void linking.startLink()}
              isLoading={linking.isStarting}
              disabled={linking.isStarting || linking.isStatusLoading}
            >
              {linking.configured
                ? whatsappLink.reconnect
                : whatsappLink.connect}
            </Button>
          </div>
        )}
      </SettingsPanel>

      <ConfirmDialog
        isOpen={confirmDisconnect}
        question={whatsappLink.disconnectConfirm}
        confirmLabel={whatsappLink.disconnectConfirmLabel}
        variant="destructive"
        isPending={linking.isDisconnecting}
        onClose={() => setConfirmDisconnect(false)}
        onConfirm={() => {
          void linking.disconnect().then(() => setConfirmDisconnect(false))
        }}
      />
    </>
  )
}
