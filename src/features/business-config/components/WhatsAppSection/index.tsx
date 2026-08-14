import { Input } from 'design-system-eduno'
import { Controller, useForm } from 'react-hook-form'

import { StatusBadge } from '@/components/StatusBadge'
import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS, PATTERNS } from '@/utils/validations'

import { BUSINESS_CONFIG_COPY } from '../../constants'
import { useUpdateBusinessConfig } from '../../services'
import { SettingsSectionEnum } from '../../types'
import type {
  IBusinessConfig,
  ISettingsSectionProps,
  IWhatsAppFormValues
} from '../../types'
import { SettingsField } from '../SettingsField'
import { SettingsPanel } from '../SettingsPanel'
import { SettingsSaveBar } from '../SettingsSaveBar'

const { fields, sections } = BUSINESS_CONFIG_COPY

const toFormValues = (config: IBusinessConfig): IWhatsAppFormValues => ({
  whatsappPhone: config.whatsappPhone ?? ''
})

export const WhatsAppSection = ({ config }: ISettingsSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const updateMutation = useUpdateBusinessConfig()

  const form = useForm<IWhatsAppFormValues>({
    defaultValues: toFormValues(config),
    values: toFormValues(config)
  })

  const submit = form.handleSubmit(async values => {
    try {
      await updateMutation.mutateAsync({
        whatsappPhone: values.whatsappPhone.trim() || null
      })
      form.reset(values)
      addSuccessNotification(BUSINESS_CONFIG_COPY.saved)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const isPending = updateMutation.isPending

  return (
    <SettingsPanel
      title={sections[SettingsSectionEnum.WHATSAPP].title}
      description={sections[SettingsSectionEnum.WHATSAPP].description}
      onSubmit={() => void submit()}
      footer={
        <SettingsSaveBar
          isDirty={form.formState.isDirty}
          isPending={isPending}
          onDiscard={() => form.reset()}
        />
      }
    >
      <SettingsField
        label={fields.whatsappStatus.label}
        hint={
          config.whatsappConnected
            ? undefined
            : BUSINESS_CONFIG_COPY.whatsappBanner.description
        }
      >
        <div>
          <StatusBadge
            isActive={config.whatsappConnected}
            activeLabel={BUSINESS_CONFIG_COPY.whatsappConnected}
            inactiveLabel={BUSINESS_CONFIG_COPY.whatsappDisconnected}
          />
        </div>
      </SettingsField>

      <Controller
        control={form.control}
        name="whatsappPhone"
        rules={{
          pattern: {
            value: PATTERNS.optionalPhoneE164,
            message: MESSAGE_VALIDATION_ERRORS.invalidPhone
          }
        }}
        render={({ field, fieldState }) => (
          <SettingsField
            htmlFor="config-whatsapp-phone"
            label={fields.whatsappPhone.label}
            hint={fields.whatsappPhone.hint}
            error={fieldState.error?.message}
          >
            <Input
              id="config-whatsapp-phone"
              type="tel"
              inputMode="tel"
              {...field}
              disabled={isPending}
              placeholder={fields.whatsappPhone.placeholder}
              className="sm:max-w-xs"
            />
          </SettingsField>
        )}
      />
    </SettingsPanel>
  )
}
