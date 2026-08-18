import type { ILoginStoryScenario } from '../../../../../types'
import { LoginStoryStepEnum } from '../../../../../types'

export interface IAgendaPreviewProps {
  step: LoginStoryStepEnum
  scenario: ILoginStoryScenario
}
