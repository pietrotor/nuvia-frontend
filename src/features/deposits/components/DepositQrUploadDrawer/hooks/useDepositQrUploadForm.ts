import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { DEPOSIT_QRS_COPY } from '../../../constants'
import { useUploadDepositQr } from '../../../services'
import { isValidDepositQrFile } from '../../../utils/isValidDepositQrFile'
import type { IDepositQrUploadFormValues } from '../types'

interface IUseDepositQrUploadFormParams {
  branchId: string
  onSaved: () => void
}

export const useDepositQrUploadForm = ({
  branchId,
  onSaved
}: IUseDepositQrUploadFormParams) => {
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState<string>()
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const form = useForm<IDepositQrUploadFormValues>({
    defaultValues: { label: '' }
  })
  const upload = useUploadDepositQr({
    config: {
      onSuccess: () => {
        form.reset()
        setFile(null)
        setFileError(undefined)
        addSuccessNotification(DEPOSIT_QRS_COPY.uploaded)
        onSaved()
      },
      onError: error => addErrorNotification(getApiError(error).message)
    }
  })
  const previewUrl = useMemo(
    () => (file ? URL.createObjectURL(file) : undefined),
    [file]
  )

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const selectFile = (nextFile?: File) => {
    if (!nextFile) return

    if (!isValidDepositQrFile(nextFile)) {
      setFile(null)
      setFileError(DEPOSIT_QRS_COPY.invalidFile)
      return
    }

    setFile(nextFile)
    setFileError(undefined)
  }

  const submit = form.handleSubmit(values => {
    if (!file) {
      setFileError(DEPOSIT_QRS_COPY.fileRequired)
      return
    }

    upload.mutate({
      branchId,
      label: values.label.trim(),
      file
    })
  })

  return {
    form,
    file,
    fileError,
    previewUrl,
    selectFile,
    submit,
    isPending: upload.isPending
  }
}
