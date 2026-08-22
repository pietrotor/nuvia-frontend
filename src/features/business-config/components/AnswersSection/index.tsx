import { Button, Input, Plus, Textarea, Trash2 } from 'design-system-eduno'
import { Controller, useFieldArray, useForm } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { BUSINESS_CONFIG_COPY } from '../../constants'
import { useUpdateBusinessConfig } from '../../services'
import { SettingsSectionEnum } from '../../types'
import type {
  IAnswersFormValues,
  IBusinessConfig,
  ISettingsSectionProps
} from '../../types'
import { entriesToFaq, faqToEntries } from '../../utils/faqMapping'
import { SettingsField } from '../SettingsField'
import { SettingsPanel } from '../SettingsPanel'
import { SettingsSaveBar } from '../SettingsSaveBar'

const MAX_BUSINESS_NOTES_LENGTH = 500

const { faq, fields, sections } = BUSINESS_CONFIG_COPY

const toFormValues = (config: IBusinessConfig): IAnswersFormValues => ({
  entries: faqToEntries(config.faq),
  businessNotes: config.agentPolicy.businessNotes ?? ''
})

export const AnswersSection = ({ config }: ISettingsSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const updateMutation = useUpdateBusinessConfig()

  const form = useForm<IAnswersFormValues>({
    defaultValues: toFormValues(config),
    values: toFormValues(config)
  })

  const entries = useFieldArray({ control: form.control, name: 'entries' })

  const submit = form.handleSubmit(async values => {
    try {
      await updateMutation.mutateAsync({
        faq: entriesToFaq(values.entries),
        agentPolicy: { businessNotes: values.businessNotes.trim() || null }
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
      title={sections[SettingsSectionEnum.ANSWERS].title}
      description={sections[SettingsSectionEnum.ANSWERS].description}
      onSubmit={() => void submit()}
      footer={
        <SettingsSaveBar
          isDirty={form.formState.isDirty}
          isPending={isPending}
          onDiscard={() => form.reset()}
        />
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-foreground">
            {fields.faq.label}
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {fields.faq.hint}
          </p>
        </div>

        {entries.fields.length === 0 ? (
          <p className="text-sm text-muted-foreground">{faq.empty}</p>
        ) : (
          <div className="flex flex-col divide-y divide-border">
            {entries.fields.map((entry, index) => (
              <div
                key={entry.id}
                className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {faq.entry(index + 1)}
                  </p>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => entries.remove(index)}
                    disabled={isPending}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                    {faq.remove}
                  </Button>
                </div>

                <Controller
                  control={form.control}
                  name={`entries.${index}.question`}
                  rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
                  render={({ field, fieldState }) => (
                    <SettingsField
                      htmlFor={`faq-question-${index}`}
                      label={fields.faqQuestion}
                    >
                      <Input
                        id={`faq-question-${index}`}
                        {...field}
                        disabled={isPending}
                        error={fieldState.error?.message}
                        hasError={Boolean(fieldState.error)}
                      />
                    </SettingsField>
                  )}
                />

                <Controller
                  control={form.control}
                  name={`entries.${index}.answer`}
                  rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
                  render={({ field, fieldState }) => (
                    <SettingsField
                      htmlFor={`faq-answer-${index}`}
                      label={fields.faqAnswer}
                    >
                      <Textarea
                        id={`faq-answer-${index}`}
                        {...field}
                        disabled={isPending}
                        rows={3}
                        error={fieldState.error?.message}
                        hasError={Boolean(fieldState.error)}
                      />
                    </SettingsField>
                  )}
                />
              </div>
            ))}
          </div>
        )}

        <Button
          type="button"
          variant="outline"
          onClick={() => entries.append({ question: '', answer: '' })}
          disabled={isPending}
          className="w-full sm:w-fit"
        >
          <Plus className="size-4" />
          {faq.add}
        </Button>
      </div>

      <Controller
        control={form.control}
        name="businessNotes"
        rules={{
          maxLength: {
            value: MAX_BUSINESS_NOTES_LENGTH,
            message: MESSAGE_VALIDATION_ERRORS.tooLong(MAX_BUSINESS_NOTES_LENGTH)
          }
        }}
        render={({ field, fieldState }) => (
          <SettingsField
            htmlFor="config-business-notes"
            label={fields.businessNotes.label}
            hint={fields.businessNotes.hint}
          >
            <Textarea
              id="config-business-notes"
              {...field}
              disabled={isPending}
              rows={4}
              maxLength={MAX_BUSINESS_NOTES_LENGTH}
              placeholder={fields.businessNotes.placeholder}
              error={fieldState.error?.message}
              hasError={Boolean(fieldState.error)}
            />
          </SettingsField>
        )}
      />
    </SettingsPanel>
  )
}
