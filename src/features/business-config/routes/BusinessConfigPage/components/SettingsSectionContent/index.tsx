import {
  AnswersSection,
  AssistantSection,
  BookingSection,
  BusinessSection,
  PlanSection,
  WhatsAppSection
} from '../../../../components'
import { SettingsSectionEnum } from '../../../../types'
import type { ISettingsSectionContentProps } from './types'

export const SettingsSectionContent = ({
  section,
  config
}: ISettingsSectionContentProps) => {
  switch (section) {
    case SettingsSectionEnum.ASSISTANT:
      return <AssistantSection config={config} />
    case SettingsSectionEnum.ANSWERS:
      return <AnswersSection config={config} />
    case SettingsSectionEnum.BOOKING:
      return <BookingSection config={config} />
    case SettingsSectionEnum.WHATSAPP:
      return <WhatsAppSection config={config} />
    case SettingsSectionEnum.BUSINESS:
      return <BusinessSection config={config} />
    case SettingsSectionEnum.PLAN:
      return <PlanSection />
  }
}
