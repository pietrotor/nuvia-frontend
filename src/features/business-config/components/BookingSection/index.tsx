import { Textarea } from 'design-system-eduno'
import { Controller, useForm } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import {
  BUSINESS_CONFIG_COPY,
  CANCEL_WINDOW_PRESETS,
  LEAD_TIME_PRESETS
} from '../../constants'
import { useUpdateBusinessConfig } from '../../services'
import { SettingsSectionEnum } from '../../types'
import type {
  IBookingFormValues,
  IBusinessConfig,
  ISettingsSectionProps
} from '../../types'
import { DurationField } from '../DurationField'
import { SettingsField } from '../SettingsField'
import { SettingsPanel } from '../SettingsPanel'
import { SettingsSaveBar } from '../SettingsSaveBar'

const MAX_POLICY_HOURS = 720
const MAX_NO_SHOW_MESSAGE_LENGTH = 1000

const POLICY_HOURS_RANGE_ERROR = MESSAGE_VALIDATION_ERRORS.numberRange(
  0,
  MAX_POLICY_HOURS
)

const { fields, sections } = BUSINESS_CONFIG_COPY

const toFormValues = (config: IBusinessConfig): IBookingFormValues => ({
  minLeadTimeHours: config.bookingPolicy.minLeadTimeHours,
  cancelRescheduleHours: config.bookingPolicy.cancelRescheduleHours,
  noShowMessage: config.bookingPolicy.noShowMessage
})

export const BookingSection = ({ config }: ISettingsSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const updateMutation = useUpdateBusinessConfig()

  const form = useForm<IBookingFormValues>({
    defaultValues: toFormValues(config),
    values: toFormValues(config)
  })

  const submit = form.handleSubmit(async values => {
    try {
      await updateMutation.mutateAsync({
        bookingPolicy: {
          minLeadTimeHours: Number(values.minLeadTimeHours),
          cancelRescheduleHours: Number(values.cancelRescheduleHours),
          noShowMessage: values.noShowMessage.trim()
        }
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
      title={sections[SettingsSectionEnum.BOOKING].title}
      description={sections[SettingsSectionEnum.BOOKING].description}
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
        name="minLeadTimeHours"
        rules={{
          required: MESSAGE_VALIDATION_ERRORS.required,
          min: { value: 0, message: POLICY_HOURS_RANGE_ERROR },
          max: { value: MAX_POLICY_HOURS, message: POLICY_HOURS_RANGE_ERROR }
        }}
        render={({ field, fieldState }) => (
          <DurationField
            id="config-min-lead-time"
            label={fields.minLeadTimeHours.label}
            hint={fields.minLeadTimeHours.hint}
            options={LEAD_TIME_PRESETS}
            unitLabel={BUSINESS_CONFIG_COPY.duration.hours}
            min={0}
            max={MAX_POLICY_HOURS}
            value={field.value}
            onChange={field.onChange}
            disabled={isPending}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={form.control}
        name="cancelRescheduleHours"
        rules={{
          required: MESSAGE_VALIDATION_ERRORS.required,
          min: { value: 0, message: POLICY_HOURS_RANGE_ERROR },
          max: { value: MAX_POLICY_HOURS, message: POLICY_HOURS_RANGE_ERROR }
        }}
        render={({ field, fieldState }) => (
          <DurationField
            id="config-cancel-hours"
            label={fields.cancelRescheduleHours.label}
            hint={fields.cancelRescheduleHours.hint}
            options={CANCEL_WINDOW_PRESETS}
            unitLabel={BUSINESS_CONFIG_COPY.duration.hours}
            min={0}
            max={MAX_POLICY_HOURS}
            value={field.value}
            onChange={field.onChange}
            disabled={isPending}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={form.control}
        name="noShowMessage"
        rules={{
          required: MESSAGE_VALIDATION_ERRORS.required,
          maxLength: {
            value: MAX_NO_SHOW_MESSAGE_LENGTH,
            message: MESSAGE_VALIDATION_ERRORS.tooLong(
              MAX_NO_SHOW_MESSAGE_LENGTH
            )
          }
        }}
        render={({ field, fieldState }) => (
          <SettingsField
            htmlFor="config-no-show-message"
            label={fields.noShowMessage.label}
            hint={fields.noShowMessage.hint}
            error={fieldState.error?.message}
          >
            <Textarea
              id="config-no-show-message"
              {...field}
              disabled={isPending}
              rows={3}
              maxLength={MAX_NO_SHOW_MESSAGE_LENGTH}
            />
          </SettingsField>
        )}
      />
    </SettingsPanel>
  )
}
