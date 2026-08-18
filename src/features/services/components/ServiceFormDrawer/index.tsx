import {
  Button,
  Checkbox,
  Drawer,
  Input,
  Label,
  Switch,
  Textarea
} from 'design-system-eduno'
import { Controller } from 'react-hook-form'

import type { IProfessional } from '@/features/professionals'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { SERVICES_COPY } from '../../constants'
import { useServiceForm } from '../../hooks/useServiceForm'
import type { IService } from '../../types'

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
  const { form, submit, isPending, isEditing } = useServiceForm({
    service,
    onSaved: overlay.close
  })

  const requiresDeposit = form.watch('requiresDeposit')
  const depositMode = form.watch('depositMode')
  const selectedProfessionals = form.watch('professionalIds')

  return (
    <Drawer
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
            minLength: { value: 2, message: MESSAGE_VALIDATION_ERRORS.required }
          }}
          render={({ field, fieldState }) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="service-name">{SERVICES_COPY.fields.name}</Label>
              <Input
                id="service-name"
                {...field}
                disabled={isPending}
                placeholder="Limpieza facial"
              />
              {fieldState.error?.message ? (
                <p className="text-sm text-destructive">
                  {fieldState.error.message}
                </p>
              ) : null}
            </div>
          )}
        />

        <Controller
          control={form.control}
          name="description"
          rules={{
            maxLength: {
              value: 2000,
              message: MESSAGE_VALIDATION_ERRORS.invalidField
            }
          }}
          render={({ field, fieldState }) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="service-description">
                {SERVICES_COPY.fields.description}
              </Label>
              <Textarea
                id="service-description"
                {...field}
                disabled={isPending}
                rows={3}
                placeholder={SERVICES_COPY.fields.descriptionHint}
              />
              <p className="text-xs text-muted-foreground">
                {SERVICES_COPY.fields.descriptionHint}
              </p>
              {fieldState.error?.message ? (
                <p className="text-sm text-destructive">
                  {fieldState.error.message}
                </p>
              ) : null}
            </div>
          )}
        />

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
            min: { value: 1, message: MESSAGE_VALIDATION_ERRORS.required },
            max: { value: 1440, message: MESSAGE_VALIDATION_ERRORS.invalidField }
          }}
          render={({ field, fieldState }) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="service-duration">
                {SERVICES_COPY.fields.duration}
              </Label>
              <Input
                id="service-duration"
                type="number"
                min={1}
                max={1440}
                value={field.value}
                onChange={event => field.onChange(Number(event.target.value))}
                disabled={isPending}
              />
              {fieldState.error?.message ? (
                <p className="text-sm text-destructive">
                  {fieldState.error.message}
                </p>
              ) : null}
            </div>
          )}
        />

        <Controller
          control={form.control}
          name="price"
          rules={{
            required: MESSAGE_VALIDATION_ERRORS.required,
            pattern: {
              value: /^\d{1,10}(?:\.\d{1,2})?$/,
              message: MESSAGE_VALIDATION_ERRORS.invalidField
            }
          }}
          render={({ field, fieldState }) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="service-price">{SERVICES_COPY.fields.price}</Label>
              <Input
                id="service-price"
                {...field}
                disabled={isPending}
                placeholder="150.00"
                inputMode="decimal"
              />
              {fieldState.error?.message ? (
                <p className="text-sm text-destructive">
                  {fieldState.error.message}
                </p>
              ) : null}
            </div>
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
                rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
                render={({ field, fieldState }) => (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="service-deposit-amount">
                      {SERVICES_COPY.fields.depositAmount}
                    </Label>
                    <Input
                      id="service-deposit-amount"
                      {...field}
                      disabled={isPending}
                      placeholder="50.00"
                      inputMode="decimal"
                    />
                    {fieldState.error?.message ? (
                      <p className="text-sm text-destructive">
                        {fieldState.error.message}
                      </p>
                    ) : null}
                  </div>
                )}
              />
            ) : (
              <Controller
                control={form.control}
                name="depositPercent"
                rules={{
                  required: MESSAGE_VALIDATION_ERRORS.required,
                  min: { value: 1, message: MESSAGE_VALIDATION_ERRORS.invalidField },
                  max: {
                    value: 100,
                    message: MESSAGE_VALIDATION_ERRORS.invalidField
                  }
                }}
                render={({ field, fieldState }) => (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="service-deposit-percent">
                      {SERVICES_COPY.fields.depositPercent}
                    </Label>
                    <Input
                      id="service-deposit-percent"
                      type="number"
                      min={1}
                      max={100}
                      {...field}
                      disabled={isPending}
                    />
                    {fieldState.error?.message ? (
                      <p className="text-sm text-destructive">
                        {fieldState.error.message}
                      </p>
                    ) : null}
                  </div>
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
          {form.formState.errors.professionalIds?.message ? (
            <p className="text-sm text-destructive">
              {form.formState.errors.professionalIds.message}
            </p>
          ) : null}
        </div>
      </form>
    </Drawer>
  )
}
