import type {
  IBusinessConfig,
  IWhatsAppFormValues
} from '../../../../types'

export const toWhatsAppFormValues = (
  config: IBusinessConfig
): IWhatsAppFormValues => ({
  whatsappPhone: config.whatsappPhone ?? null
})
