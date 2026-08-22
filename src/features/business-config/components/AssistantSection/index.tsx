import { Input } from 'design-system-eduno'
import { Controller, useForm, useWatch } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import {
  AGENT_TONE_OPTIONS,
  AUTO_RESUME_PRESETS,
  BUSINESS_CONFIG_COPY,
  EMOJI_POLICY_OPTIONS
} from '../../constants'
import { useUpdateBusinessConfig } from '../../services'
import { SettingsSectionEnum } from '../../types'
import type {
  IAssistantFormValues,
  IBusinessConfig,
  ISettingsSectionProps
} from '../../types'
import { AgentPreview } from '../AgentPreview'
import { ChoiceField } from '../ChoiceField'
import { DurationField } from '../DurationField'
import { SettingsField } from '../SettingsField'
import { SettingsPanel } from '../SettingsPanel'
import { SettingsSaveBar } from '../SettingsSaveBar'

const MAX_AUTO_RESUME_MINUTES = 10080

const AUTO_RESUME_RANGE_ERROR = MESSAGE_VALIDATION_ERRORS.numberRange(
  0,
  MAX_AUTO_RESUME_MINUTES
)

const { fields, sections } = BUSINESS_CONFIG_COPY

const toFormValues = (config: IBusinessConfig): IAssistantFormValues => ({
  agentName: config.agentName,
  tone: config.tone,
  emojiPolicy: config.agentPolicy.emojiPolicy,
  handoffAutoResumeMinutes: config.agentPolicy.handoffAutoResumeMinutes
})

export const AssistantSection = ({ config }: ISettingsSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const updateMutation = useUpdateBusinessConfig()

  const form = useForm<IAssistantFormValues>({
    defaultValues: toFormValues(config),
    values: toFormValues(config)
  })

  const submit = form.handleSubmit(async values => {
    try {
      await updateMutation.mutateAsync({
        agentName: values.agentName.trim(),
        tone: values.tone,
        agentPolicy: {
          emojiPolicy: values.emojiPolicy,
          handoffAutoResumeMinutes: Number(values.handoffAutoResumeMinutes)
        }
      })
      form.reset(values)
      addSuccessNotification(BUSINESS_CONFIG_COPY.saved)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const isPending = updateMutation.isPending

  const [previewName, previewTone, previewEmojiPolicy] = useWatch({
    control: form.control,
    name: ['agentName', 'tone', 'emojiPolicy']
  })

  return (
    <SettingsPanel
      title={sections[SettingsSectionEnum.ASSISTANT].title}
      description={sections[SettingsSectionEnum.ASSISTANT].description}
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
        name="agentName"
        rules={{
          required: MESSAGE_VALIDATION_ERRORS.required,
          minLength: {
            value: 2,
            message: MESSAGE_VALIDATION_ERRORS.tooShort(2)
          }
        }}
        render={({ field, fieldState }) => (
          <SettingsField
            htmlFor="config-agent-name"
            label={fields.agentName.label}
            hint={fields.agentName.hint}
          >
            <Input
              id="config-agent-name"
              {...field}
              disabled={isPending}
              className="sm:max-w-xs"
              error={fieldState.error?.message}
              hasError={Boolean(fieldState.error)}
            />
          </SettingsField>
        )}
      />

      <Controller
        control={form.control}
        name="tone"
        rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
        render={({ field, fieldState }) => (
          <ChoiceField
            id="config-tone"
            label={fields.tone.label}
            options={AGENT_TONE_OPTIONS}
            value={field.value}
            onChange={field.onChange}
            disabled={isPending}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={form.control}
        name="emojiPolicy"
        rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
        render={({ field, fieldState }) => (
          <ChoiceField
            id="config-emoji-policy"
            label={fields.emojiPolicy.label}
            options={EMOJI_POLICY_OPTIONS}
            value={field.value}
            onChange={field.onChange}
            disabled={isPending}
            error={fieldState.error?.message}
          />
        )}
      />

      <AgentPreview
        agentName={previewName.trim() || config.agentName}
        tone={previewTone}
        emojiPolicy={previewEmojiPolicy}
      />

      <Controller
        control={form.control}
        name="handoffAutoResumeMinutes"
        rules={{
          required: MESSAGE_VALIDATION_ERRORS.required,
          min: { value: 0, message: AUTO_RESUME_RANGE_ERROR },
          max: { value: MAX_AUTO_RESUME_MINUTES, message: AUTO_RESUME_RANGE_ERROR }
        }}
        render={({ field, fieldState }) => (
          <DurationField
            id="config-handoff-resume"
            label={fields.handoffAutoResumeMinutes.label}
            hint={fields.handoffAutoResumeMinutes.hint}
            options={AUTO_RESUME_PRESETS}
            unitLabel={BUSINESS_CONFIG_COPY.duration.minutes}
            min={0}
            max={MAX_AUTO_RESUME_MINUTES}
            value={field.value}
            onChange={field.onChange}
            disabled={isPending}
            error={fieldState.error?.message}
          />
        )}
      />
    </SettingsPanel>
  )
}
