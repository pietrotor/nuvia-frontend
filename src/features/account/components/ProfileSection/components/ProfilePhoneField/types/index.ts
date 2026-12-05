import type { Control } from 'react-hook-form'

import type { IProfileFormValues } from '../../../../../types'

export interface IProfilePhoneFieldProps {
  control: Control<IProfileFormValues>
  disabled: boolean
}
