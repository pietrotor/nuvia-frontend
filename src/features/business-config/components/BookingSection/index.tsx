import { Checkbox, Switch, Textarea } from 'design-system-eduno'
import { Controller, useForm, useWatch } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { useMySubscription } from '@/features/subscription/services'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import {
  BUSINESS_CONFIG_COPY,
  CANCEL_WINDOW_PRESETS,
  CLIENT_REMINDER_OFFSET_OPTIONS,
  LEAD_TIME_PRESETS,
  MAX_CLIENT_REMINDER_OFFSETS
} from '../../constants'
import { useUpdateBusinessConfig } from '../../services'
import { SettingsSectionEnum } from '../../types'
import type {
  ClientReminderOffset,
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

const DEFAULT_REMINDER_OFFSETS: ClientReminderOffset[] = ['24h', '2h']

const DEFAULT_REMINDER_POLICY = {
  enabled: true,
  offsets: ['24h', '2h'] as ClientReminderOffset[],
  thankYouAfterVisit: false
}

const toFormValues = (config: IBusinessConfig): IBookingFormValues => {
  const reminders = config.clientReminderPolicy ?? DEFAULT_REMINDER_POLICY
  return {
    minLeadTimeHours: config.bookingPolicy.minLeadTimeHours,
    cancelRescheduleHours: config.bookingPolicy.cancelRescheduleHours,
    noShowMessage: config.bookingPolicy.noShowMessage,
    remindersEnabled: reminders.enabled,
    reminderOffsets:
      reminders.offsets.length > 0
        ? reminders.offsets
        : DEFAULT_REMINDER_OFFSETS,
    thankYouAfterVisit: reminders.thankYouAfterVisit
  }
}

export const BookingSection = ({ config }: ISettingsSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const updateMutation = useUpdateBusinessConfig()
  const subscriptionQuery = useMySubscription()
  const remindersOnPlan = subscriptionQuery.data?.features.reminders === true

  const form = useForm<IBookingFormValues>({
    defaultValues: toFormValues(config),
    values: toFormValues(config)
  })

  const remindersEnabled = useWatch({
    control: form.control,
    name: 'remindersEnabled'
  })
  const reminderOffsets = useWatch({
    control: form.control,
    name: 'reminderOffsets'
  })

  const submit = form.handleSubmit(async values => {
    try {
      await updateMutation.mutateAsync({
        bookingPolicy: {
          minLeadTimeHours: Number(values.minLeadTimeHours),
          cancelRescheduleHours: Number(values.cancelRescheduleHours),
          noShowMessage: values.noShowMessage.trim()
        },
        clientReminderPolicy: {
          enabled: remindersOnPlan ? values.remindersEnabled : false,
          offsets: values.reminderOffsets,
          thankYouAfterVisit: remindersOnPlan
            ? values.thankYouAfterVisit
            : false
        }
      })
      form.reset(values)
      addSuccessNotification(BUSINESS_CONFIG_COPY.saved)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const isPending = updateMutation.isPending
  const remindersLocked = !remindersOnPlan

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
          >
            <Textarea
              id="config-no-show-message"
              {...field}
              disabled={isPending}
              rows={3}
              maxLength={MAX_NO_SHOW_MESSAGE_LENGTH}
              error={fieldState.error?.message}
              hasError={Boolean(fieldState.error)}
            />
          </SettingsField>
        )}
      />

      <Controller
        control={form.control}
        name="remindersEnabled"
        render={({ field }) => (
          <SettingsField
            label={fields.clientReminders.label}
            hint={
              remindersLocked
                ? fields.clientReminders.planLocked
                : fields.clientReminders.hint
            }
          >
            <div className="flex items-center justify-between gap-3">
              <Switch
                checked={remindersLocked ? false : field.value}
                onCheckedChange={field.onChange}
                disabled={isPending || remindersLocked}
              />
            </div>
          </SettingsField>
        )}
      />

      <Controller
        control={form.control}
        name="reminderOffsets"
        rules={{
          validate: offsets =>
            !remindersEnabled || remindersLocked || offsets.length > 0
              ? true
              : MESSAGE_VALIDATION_ERRORS.required
        }}
        render={({ field, fieldState }) => (
          <SettingsField
            label={fields.reminderOffsets.label}
            hint={fields.clientReminders.maxSelected}
            error={fieldState.error?.message}
          >
            <div className="flex flex-col gap-2">
              {CLIENT_REMINDER_OFFSET_OPTIONS.map(option => {
                const checked = field.value.includes(option.value)
                const atCap =
                  !checked && field.value.length >= MAX_CLIENT_REMINDER_OFFSETS

                return (
                  <label
                    key={option.value}
                    className="flex items-center gap-2 text-sm"
                  >
                    <Checkbox
                      checked={checked}
                      disabled={
                        isPending ||
                        remindersLocked ||
                        !remindersEnabled ||
                        atCap
                      }
                      onCheckedChange={next => {
                        const current = reminderOffsets
                        field.onChange(
                          next
                            ? [...current, option.value]
                            : current.filter(item => item !== option.value)
                        )
                      }}
                    />
                    <span>{option.label}</span>
                  </label>
                )
              })}
            </div>
          </SettingsField>
        )}
      />

      <Controller
        control={form.control}
        name="thankYouAfterVisit"
        render={({ field }) => (
          <SettingsField
            label={fields.thankYouAfterVisit.label}
            hint={fields.thankYouAfterVisit.hint}
          >
            <div className="flex items-center justify-between gap-3">
              <Switch
                checked={remindersLocked ? false : field.value}
                onCheckedChange={field.onChange}
                disabled={isPending || remindersLocked || !remindersEnabled}
              />
            </div>
          </SettingsField>
        )}
      />
    </SettingsPanel>
  )
}
