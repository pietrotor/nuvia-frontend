import {
  Button,
  ErrorField,
  ImageIcon,
  Input,
  Label,
  Upload
} from 'design-system-eduno'
import { useRef } from 'react'

import { DrawerLayerId, StackedDrawer } from '@/components'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { DEPOSIT_QR_ACCEPT, DEPOSIT_QRS_COPY } from '../../constants'
import { useDepositQrUploadForm } from './hooks/useDepositQrUploadForm'
import type { IDepositQrUploadDrawerProps } from './types'

const FILE_INPUT_ID = 'deposit-qr-image'
const FILE_ERROR_ID = 'deposit-qr-image-error'
const LABEL_INPUT_ID = 'deposit-qr-label'

export const DepositQrUploadDrawer = ({
  branchId,
  branchName,
  onClose
}: IDepositQrUploadDrawerProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const overlay = useAnimatedOverlay({ onClose })
  const { form, file, fileError, previewUrl, selectFile, submit, isPending } =
    useDepositQrUploadForm({
      branchId,
      onSaved: overlay.close
    })

  return (
    <StackedDrawer
      layerId={DrawerLayerId.DepositQrUpload}
      open={overlay.isOpen}
      onOpenChange={open => !open && overlay.close()}
      title={DEPOSIT_QRS_COPY.uploadTitle}
      description={`${DEPOSIT_QRS_COPY.uploadDescription} ${branchName}.`}
      size="lg"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={overlay.close} disabled={isPending}>
            {DEPOSIT_QRS_COPY.close}
          </Button>
          <Button
            onClick={submit}
            isLoading={isPending}
            disabled={isPending || !file}
          >
            {DEPOSIT_QRS_COPY.upload}
          </Button>
        </div>
      }
    >
      <form
        className="flex flex-col gap-6"
        onSubmit={event => {
          event.preventDefault()
          void submit()
        }}
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={LABEL_INPUT_ID}>
            {DEPOSIT_QRS_COPY.accountLabel}
          </Label>
          <Input
            id={LABEL_INPUT_ID}
            placeholder={DEPOSIT_QRS_COPY.accountPlaceholder}
            disabled={isPending}
            aria-invalid={Boolean(form.formState.errors.label)}
            {...form.register('label', {
              required: MESSAGE_VALIDATION_ERRORS.required,
              minLength: {
                value: 2,
                message: MESSAGE_VALIDATION_ERRORS.tooShort(2)
              },
              validate: value =>
                value.trim().length >= 2 ||
                MESSAGE_VALIDATION_ERRORS.tooShort(2),
              maxLength: {
                value: 100,
                message: MESSAGE_VALIDATION_ERRORS.tooLong(100)
              }
            })}
          />
          <p className="text-sm text-muted-foreground">
            {DEPOSIT_QRS_COPY.accountHint}
          </p>
          <ErrorField error={form.formState.errors.label?.message} />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <Label htmlFor={FILE_INPUT_ID}>{DEPOSIT_QRS_COPY.fileLabel}</Label>
            <p className="text-sm text-muted-foreground">
              {DEPOSIT_QRS_COPY.fileHint}
            </p>
          </div>

          <input
            ref={fileInputRef}
            id={FILE_INPUT_ID}
            type="file"
            accept={DEPOSIT_QR_ACCEPT}
            className="sr-only"
            tabIndex={-1}
            disabled={isPending}
            aria-invalid={Boolean(fileError)}
            aria-describedby={fileError ? FILE_ERROR_ID : undefined}
            onChange={event => {
              selectFile(event.target.files?.[0])
              event.target.value = ''
            }}
          />

          {previewUrl ? (
            <div className="flex flex-col gap-3 rounded-lg bg-muted/40 p-4 sm:flex-row sm:items-center">
              <img
                src={previewUrl}
                alt={DEPOSIT_QRS_COPY.selectedFile}
                className="aspect-square w-full rounded-md object-contain sm:w-32"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{file?.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {DEPOSIT_QRS_COPY.selectedFile}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex min-h-40 items-center justify-center rounded-lg bg-muted/40 p-6">
              <ImageIcon
                className="size-10 text-muted-foreground/60"
                aria-hidden="true"
              />
            </div>
          )}

          <Button
            type="button"
            variant="outline"
            className="min-h-11 self-start"
            disabled={isPending}
            aria-invalid={Boolean(fileError)}
            aria-describedby={fileError ? FILE_ERROR_ID : undefined}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="mr-2 size-4" aria-hidden="true" />
            {file ? DEPOSIT_QRS_COPY.changeFile : DEPOSIT_QRS_COPY.chooseFile}
          </Button>
          <div id={FILE_ERROR_ID}>
            <ErrorField error={fileError} />
          </div>
        </div>
      </form>
    </StackedDrawer>
  )
}
