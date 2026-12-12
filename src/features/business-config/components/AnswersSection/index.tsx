import { Button, Input, Plus, Textarea, Trash2 } from 'design-system-eduno'
import { Controller, useFieldArray, useForm } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { useTradeVocabulary } from '@/hooks/useTradeVocabulary'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import {
  BUSINESS_CONFIG_COPY,
  BUSINESS_DESCRIPTION_MAX_LENGTH,
  buildBusinessDescriptionCopy
} from '../../constants'
import { useUpdateBusinessConfig } from '../../services'
import { SettingsSectionEnum } from '../../types'
import type {
  IAnswersFormValues,
  IBusinessConfig,
  ISettingsSectionProps
} from '../../types'
import { appendQuestion } from '../../utils/appendQuestion'
import { entriesToFaq, faqToEntries } from '../../utils/faqMapping'
import { SettingsField } from '../SettingsField'
import { SettingsPanel } from '../SettingsPanel'
import { SettingsSaveBar } from '../SettingsSaveBar'

const { faq, fields, sections } = BUSINESS_CONFIG_COPY

const toFormValues = (config: IBusinessConfig): IAnswersFormValues => ({
  entries: faqToEntries(config.faq),
  businessDescription: config.businessDescription ?? ''
})

export const AnswersSection = ({ config }: ISettingsSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const updateMutation = useUpdateBusinessConfig()
  const { lexicon } = useTradeVocabulary()
  const descriptionCopy = buildBusinessDescriptionCopy(lexicon)

  const form = useForm<IAnswersFormValues>({
    defaultValues: toFormValues(config),
    values: toFormValues(config)
  })

  const entries = useFieldArray({ control: form.control, name: 'entries' })

  const submit = form.handleSubmit(async values => {
    try {
      await updateMutation.mutateAsync({
        faq: entriesToFaq(values.entries),
        businessDescription: values.businessDescription.trim() || null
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
        name="businessDescription"
        rules={{
          maxLength: {
            value: BUSINESS_DESCRIPTION_MAX_LENGTH,
            message: MESSAGE_VALIDATION_ERRORS.tooLong(
              BUSINESS_DESCRIPTION_MAX_LENGTH
            )
          }
        }}
        render={({ field, fieldState }) => (
          <SettingsField
            htmlFor="config-business-description"
            label={descriptionCopy.label}
            hint={descriptionCopy.hint}
          >
            <div className="flex flex-col gap-2">
              <p className="text-xs text-muted-foreground">
                {descriptionCopy.suggestionsTitle}
              </p>
              <ul className="flex flex-wrap gap-2">
                {descriptionCopy.suggestions.map(question => (
                  <li key={question}>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={isPending}
                      aria-label={descriptionCopy.suggestionAriaLabel(question)}
                      onClick={() =>
                        field.onChange(
                          appendQuestion(field.value, question)
                        )
                      }
                      className="h-auto min-h-9 whitespace-normal text-left font-normal"
                    >
                      {question}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
            <Textarea
              id="config-business-description"
              {...field}
              disabled={isPending}
              rows={8}
              placeholder={descriptionCopy.placeholder}
              error={fieldState.error?.message}
              hasError={Boolean(fieldState.error)}
            />
            <p
              className="text-right text-xs tabular-nums text-muted-foreground"
              aria-live="polite"
            >
              {descriptionCopy.counter(field.value.length)}
            </p>
          </SettingsField>
        )}
      />
    </SettingsPanel>
  )
}
