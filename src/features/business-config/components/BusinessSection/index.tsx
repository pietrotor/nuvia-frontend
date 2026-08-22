import { Badge, Input, Selector } from 'design-system-eduno'
import { Controller, useForm } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS, PATTERNS } from '@/utils/validations'

import {
  BUSINESS_CATEGORY_LABELS,
  BUSINESS_CONFIG_COPY,
  COUNTRY_CODE_OPTIONS,
  CURRENCY_OPTIONS
} from '../../constants'
import { useUpdateBusinessConfig } from '../../services'
import { SettingsSectionEnum } from '../../types'
import type {
  IBusinessConfig,
  IBusinessFormValues,
  ISettingsSectionProps
} from '../../types'
import { ChoiceField } from '../ChoiceField'
import { SettingsField } from '../SettingsField'
import { SettingsPanel } from '../SettingsPanel'
import { SettingsSaveBar } from '../SettingsSaveBar'

const { fields, sections } = BUSINESS_CONFIG_COPY

const toFormValues = (config: IBusinessConfig): IBusinessFormValues => ({
  logoUrl: config.logoUrl ?? '',
  currency: config.currency.code,
  countryCode: config.countryCode,
  slug: config.slug
})

export const BusinessSection = ({ config }: ISettingsSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const updateMutation = useUpdateBusinessConfig()

  const form = useForm<IBusinessFormValues>({
    defaultValues: toFormValues(config),
    values: toFormValues(config)
  })

  const submit = form.handleSubmit(async values => {
    try {
      await updateMutation.mutateAsync({
        slug: values.slug.trim(),
        logoUrl: values.logoUrl.trim() || null,
        currency: values.currency,
        countryCode: values.countryCode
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
      title={sections[SettingsSectionEnum.BUSINESS].title}
      description={sections[SettingsSectionEnum.BUSINESS].description}
      onSubmit={() => void submit()}
      footer={
        <SettingsSaveBar
          isDirty={form.formState.isDirty}
          isPending={isPending}
          onDiscard={() => form.reset()}
        />
      }
    >
      <Controller
        control={form.control}
        name="slug"
        rules={{
          required: MESSAGE_VALIDATION_ERRORS.required,
          pattern: {
            value: PATTERNS.slug,
            message: MESSAGE_VALIDATION_ERRORS.invalidSlug
          }
        }}
        render={({ field, fieldState }) => (
          <SettingsField
            htmlFor="config-slug"
            label={fields.slug.label}
            hint={fields.slug.hint}
          >
            <Input
              id="config-slug"
              {...field}
              disabled={isPending}
              placeholder={fields.slug.placeholder}
              className="sm:max-w-xs"
              error={fieldState.error?.message}
              hasError={Boolean(fieldState.error)}
            />
          </SettingsField>
        )}
      />

      <Controller
        control={form.control}
        name="logoUrl"
        rules={{
          pattern: {
            value: PATTERNS.optionalHttpUrl,
            message: MESSAGE_VALIDATION_ERRORS.invalidUrl
          }
        }}
        render={({ field, fieldState }) => (
          <SettingsField
            htmlFor="config-logo-url"
            label={fields.logoUrl.label}
            hint={fields.logoUrl.hint}
          >
            <Input
              id="config-logo-url"
              type="url"
              inputMode="url"
              {...field}
              disabled={isPending}
              placeholder={fields.logoUrl.placeholder}
              error={fieldState.error?.message}
              hasError={Boolean(fieldState.error)}
            />
          </SettingsField>
        )}
      />

      <Controller
        control={form.control}
        name="countryCode"
        rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
        render={({ field, fieldState }) => (
          <SettingsField
            htmlFor="config-country-code"
            label={fields.countryCode.label}
            hint={fields.countryCode.hint}
          >
            <Selector
              id="config-country-code"
              options={COUNTRY_CODE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              disabled={isPending}
              hasError={Boolean(fieldState.error)}
              error={fieldState.error?.message}
            />
          </SettingsField>
        )}
      />

      <Controller
        control={form.control}
        name="currency"
        rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
        render={({ field, fieldState }) => (
          <ChoiceField
            id="config-currency"
            label={fields.currency.label}
            hint={fields.currency.hint}
            options={CURRENCY_OPTIONS}
            value={field.value}
            onChange={field.onChange}
            disabled={isPending}
            error={fieldState.error?.message}
          />
        )}
      />

      <SettingsField
        label={fields.businessCategory.label}
        hint={BUSINESS_CONFIG_COPY.readOnly}
      >
        <div>
          <Badge variant="secondary">
            {BUSINESS_CATEGORY_LABELS[config.businessCategory]}
          </Badge>
        </div>
      </SettingsField>
    </SettingsPanel>
  )
}
