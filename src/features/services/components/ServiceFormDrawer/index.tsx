import {
  Button,
  Checkbox,
  ErrorField,
  Input,
  Label,
  Selector,
  Switch,
  Textarea
} from 'design-system-eduno'
import { Controller } from 'react-hook-form'

import { DrawerLayerId, StackedDrawer } from '@/components'
import type { IProfessional } from '@/features/professionals'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { MESSAGE_VALIDATION_ERRORS, PATTERNS } from '@/utils/validations'

import {
  SERVICE_DETAIL_MAX_LENGTH,
  SERVICE_DETAILS_COPY,
  SERVICES_COPY
} from '../../constants'
import { useServiceForm } from '../../hooks/useServiceForm'
import {
  BookingQuestionKindEnum,
  type IService,
  type IServiceFormValues
} from '../../types'

type TServiceDetailField = Extract<
  keyof IServiceFormValues,
  'includes' | 'excludes' | 'preparation'
>

const SERVICE_DETAIL_FIELDS: {
  name: TServiceDetailField
  label: string
  placeholder: string
  hint?: string
}[] = [
  { name: 'includes', ...SERVICE_DETAILS_COPY.includes },
  { name: 'excludes', ...SERVICE_DETAILS_COPY.excludes },
  { name: 'preparation', ...SERVICE_DETAILS_COPY.preparation }
]

interface IServiceFormDrawerProps {
  service?: IService | null
  professionals: IProfessional[]
  onClose: () => void
}

export const ServiceFormDrawer = ({
  service,
  professionals,
  onClose
}: IServiceFormDrawerProps) => {
  const overlay = useAnimatedOverlay({ onClose })
  const { form, questions, addQuestion, submit, isPending, isEditing } =
    useServiceForm({
      service,
      onSaved: overlay.close
    })

  const requiresDeposit = form.watch('requiresDeposit')
  const depositMode = form.watch('depositMode')
  const selectedProfessionals = form.watch('professionalIds')
  const kindOptions = [
    {
      value: BookingQuestionKindEnum.TEXT,
      label: SERVICES_COPY.fields.questionKindText
    },
    {
      value: BookingQuestionKindEnum.YES_NO,
      label: SERVICES_COPY.fields.questionKindYesNo
    }
  ]

  return (
    <StackedDrawer
      layerId={DrawerLayerId.ServiceForm}
      open={overlay.isOpen}
      onOpenChange={open => !open && overlay.close()}
      title={isEditing ? SERVICES_COPY.editTitle : SERVICES_COPY.createTitle}
      description={
        isEditing
          ? SERVICES_COPY.editDescription
          : SERVICES_COPY.createDescription
      }
      size="xl"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={overlay.close} disabled={isPending}>
            Volver
          </Button>
          <Button onClick={submit} isLoading={isPending} disabled={isPending}>
            {SERVICES_COPY.save}
          </Button>
        </div>
      }
    >
      <form
        noValidate
        onSubmit={event => {
          event.preventDefault()
          void submit()
        }}
        className="flex flex-col gap-5"
      >
        <Controller
          control={form.control}
          name="name"
          rules={{
            required: MESSAGE_VALIDATION_ERRORS.required,
            minLength: {
              value: 2,
              message: MESSAGE_VALIDATION_ERRORS.tooShort(2)
            }
          }}
          render={({ field, fieldState }) => (
            <Input
              id="service-name"
              label={SERVICES_COPY.fields.name}
              {...field}
              disabled={isPending}
              placeholder="Limpieza facial"
              error={fieldState.error?.message}
              hasError={Boolean(fieldState.error)}
            />
          )}
        />

        <Controller
          control={form.control}
          name="description"
          rules={{
            maxLength: {
              value: 2000,
              message: MESSAGE_VALIDATION_ERRORS.tooLong(2000)
            }
          }}
          render={({ field, fieldState }) => (
            <Textarea
              id="service-description"
              label={SERVICES_COPY.fields.description}
              {...field}
              disabled={isPending}
              rows={3}
              placeholder={SERVICES_COPY.fields.descriptionHint}
              description={SERVICES_COPY.fields.descriptionHint}
              error={fieldState.error?.message}
              hasError={Boolean(fieldState.error)}
            />
          )}
        />

        <fieldset className="flex flex-col gap-4 rounded-lg border border-border p-4">
          <legend className="px-1 text-sm font-medium text-foreground">
            {SERVICE_DETAILS_COPY.sectionTitle}
          </legend>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {SERVICE_DETAILS_COPY.sectionHint}
          </p>

          {SERVICE_DETAIL_FIELDS.map(detail => (
            <Controller
              key={detail.name}
              control={form.control}
              name={detail.name}
              rules={{
                maxLength: {
                  value: SERVICE_DETAIL_MAX_LENGTH,
                  message: MESSAGE_VALIDATION_ERRORS.tooLong(
                    SERVICE_DETAIL_MAX_LENGTH
                  )
                }
              }}
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-1.5">
                  <Textarea
                    id={`service-${detail.name}`}
                    label={detail.label}
                    {...field}
                    disabled={isPending}
                    rows={3}
                    placeholder={detail.placeholder}
                    description={detail.hint}
                    error={fieldState.error?.message}
                    hasError={Boolean(fieldState.error)}
                  />
                  <p
                    className="text-right text-xs tabular-nums text-muted-foreground"
                    aria-live="polite"
                  >
                    {SERVICE_DETAILS_COPY.counter(field.value.length)}
                  </p>
                </div>
              )}
            />
          ))}
        </fieldset>

        <Controller
          control={form.control}
          name="keywordsText"
          render={({ field }) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="service-keywords">
                {SERVICES_COPY.fields.keywords}
              </Label>
              <Input
                id="service-keywords"
                {...field}
                disabled={isPending}
                placeholder={SERVICES_COPY.fields.keywordsPlaceholder}
              />
              <p className="text-xs text-muted-foreground">
                {SERVICES_COPY.fields.keywordsHint}
              </p>
            </div>
          )}
        />

        <Controller
          control={form.control}
          name="durationMinutes"
          rules={{
            required: MESSAGE_VALIDATION_ERRORS.required,
            min: {
              value: 1,
              message: MESSAGE_VALIDATION_ERRORS.numberRange(1, 1440)
            },
            max: {
              value: 1440,
              message: MESSAGE_VALIDATION_ERRORS.numberRange(1, 1440)
            }
          }}
          render={({ field, fieldState }) => (
            <Input
              id="service-duration"
              label={SERVICES_COPY.fields.duration}
              type="number"
              min={1}
              max={1440}
              value={field.value}
              onChange={event => field.onChange(Number(event.target.value))}
              disabled={isPending}
              error={fieldState.error?.message}
              hasError={Boolean(fieldState.error)}
            />
          )}
        />

        <Controller
          control={form.control}
          name="price"
          rules={{
            required: MESSAGE_VALIDATION_ERRORS.required,
            pattern: {
              value: PATTERNS.decimalMoney,
              message: MESSAGE_VALIDATION_ERRORS.invalidField
            }
          }}
          render={({ field, fieldState }) => (
            <Input
              id="service-price"
              label={SERVICES_COPY.fields.price}
              {...field}
              disabled={isPending}
              placeholder="150.00"
              inputMode="decimal"
              error={fieldState.error?.message}
              hasError={Boolean(fieldState.error)}
            />
          )}
        />

        <Controller
          control={form.control}
          name="requiresDeposit"
          render={({ field }) => (
            <div className="flex items-center justify-between gap-3">
              <Label>{SERVICES_COPY.fields.requiresDeposit}</Label>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={isPending}
              />
            </div>
          )}
        />

        {requiresDeposit ? (
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-foreground">
              {SERVICES_COPY.fields.depositSection}
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                size="sm"
                variant={depositMode === 'amount' ? 'default' : 'outline'}
                onClick={() => form.setValue('depositMode', 'amount')}
                disabled={isPending}
              >
                {SERVICES_COPY.fields.depositModeAmount}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={depositMode === 'percent' ? 'default' : 'outline'}
                onClick={() => form.setValue('depositMode', 'percent')}
                disabled={isPending}
              >
                {SERVICES_COPY.fields.depositModePercent}
              </Button>
            </div>

            {depositMode === 'amount' ? (
              <Controller
                control={form.control}
                name="depositAmount"
                rules={{
                  required: MESSAGE_VALIDATION_ERRORS.required,
                  pattern: {
                    value: PATTERNS.decimalMoney,
                    message: MESSAGE_VALIDATION_ERRORS.invalidField
                  }
                }}
                render={({ field, fieldState }) => (
                  <Input
                    id="service-deposit-amount"
                    label={SERVICES_COPY.fields.depositAmount}
                    {...field}
                    disabled={isPending}
                    placeholder="50.00"
                    inputMode="decimal"
                    error={fieldState.error?.message}
                    hasError={Boolean(fieldState.error)}
                  />
                )}
              />
            ) : (
              <Controller
                control={form.control}
                name="depositPercent"
                rules={{
                  required: MESSAGE_VALIDATION_ERRORS.required,
                  min: {
                    value: 1,
                    message: MESSAGE_VALIDATION_ERRORS.numberRange(1, 100)
                  },
                  max: {
                    value: 100,
                    message: MESSAGE_VALIDATION_ERRORS.numberRange(1, 100)
                  }
                }}
                render={({ field, fieldState }) => (
                  <Input
                    id="service-deposit-percent"
                    label={SERVICES_COPY.fields.depositPercent}
                    type="number"
                    min={1}
                    max={100}
                    {...field}
                    disabled={isPending}
                    error={fieldState.error?.message}
                    hasError={Boolean(fieldState.error)}
                  />
                )}
              />
            )}
          </div>
        ) : null}

        <Controller
          control={form.control}
          name="clientChoosesProfessional"
          render={({ field }) => (
            <div className="flex items-center justify-between gap-3">
              <Label>{SERVICES_COPY.fields.clientChooses}</Label>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={isPending}
              />
            </div>
          )}
        />

        <div className="flex flex-col gap-2">
          <Label>{SERVICES_COPY.fields.professionals}</Label>
          <div className="flex flex-col gap-2">
            {professionals.map(professional => {
              const checked = selectedProfessionals.includes(professional.id)

              return (
                <label
                  key={professional.id}
                  className="flex items-center gap-2 text-sm"
                >
                  <Checkbox
                    checked={checked}
                    disabled={isPending || !professional.isActive}
                    onCheckedChange={next => {
                      const current = form.getValues('professionalIds')
                      form.setValue(
                        'professionalIds',
                        next
                          ? [...current, professional.id]
                          : current.filter(id => id !== professional.id),
                        { shouldValidate: true }
                      )
                    }}
                  />
                  <span
                    className={
                      professional.isActive
                        ? undefined
                        : 'text-muted-foreground'
                    }
                  >
                    {professional.name}
                    {!professional.isActive ? ' (inactivo)' : ''}
                  </span>
                </label>
              )
            })}
          </div>
          <ErrorField error={form.formState.errors.professionalIds?.message} />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <Label>{SERVICES_COPY.fields.bookingQuestions}</Label>
            <p className="text-sm text-muted-foreground">
              {SERVICES_COPY.fields.bookingQuestionsHint}
            </p>
          </div>

          {questions.fields.map((field, index) => (
            <div
              key={field.id}
              className="flex flex-col gap-3 border-t border-border pt-3"
            >
              <Controller
                control={form.control}
                name={`bookingQuestions.${index}.prompt`}
                rules={{
                  required: MESSAGE_VALIDATION_ERRORS.required,
                  minLength: {
                    value: 2,
                    message: MESSAGE_VALIDATION_ERRORS.tooShort(2)
                  }
                }}
                render={({ field: promptField, fieldState }) => (
                  <Input
                    id={`service-question-${index}`}
                    label={SERVICES_COPY.fields.questionPrompt}
                    {...promptField}
                    disabled={isPending}
                    placeholder="¿Qué zona querés tratar?"
                    error={fieldState.error?.message}
                    hasError={Boolean(fieldState.error)}
                  />
                )}
              />

              <Controller
                control={form.control}
                name={`bookingQuestions.${index}.kind`}
                render={({ field: kindField }) => (
                  <div className="flex flex-col gap-1.5">
                    <Label>{SERVICES_COPY.fields.questionKind}</Label>
                    <Selector
                      options={kindOptions}
                      value={kindField.value}
                      onValueChange={kindField.onChange}
                    />
                  </div>
                )}
              />

              <div className="flex flex-wrap items-center gap-4">
                <Controller
                  control={form.control}
                  name={`bookingQuestions.${index}.isRequired`}
                  render={({ field: requiredField }) => (
                    <label className="flex items-center gap-2 text-sm">
                      <Checkbox
                        checked={requiredField.value}
                        onCheckedChange={checked =>
                          requiredField.onChange(Boolean(checked))
                        }
                        disabled={isPending}
                      />
                      {SERVICES_COPY.fields.questionRequired}
                    </label>
                  )}
                />
                <Controller
                  control={form.control}
                  name={`bookingQuestions.${index}.isActive`}
                  render={({ field: activeField }) => (
                    <label className="flex items-center gap-2 text-sm">
                      <Checkbox
                        checked={activeField.value}
                        onCheckedChange={checked =>
                          activeField.onChange(Boolean(checked))
                        }
                        disabled={isPending}
                      />
                      {SERVICES_COPY.fields.questionActive}
                    </label>
                  )}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={isPending}
                  onClick={() => questions.remove(index)}
                >
                  {SERVICES_COPY.fields.removeQuestion}
                </Button>
              </div>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={addQuestion}
            disabled={isPending}
          >
            {SERVICES_COPY.fields.addQuestion}
          </Button>
        </div>
      </form>
    </StackedDrawer>
  )
}
