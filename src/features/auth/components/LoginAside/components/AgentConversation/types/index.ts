import type { ILoginStoryScenario } from '../../../../../types'
import { LoginStoryStepEnum } from '../../../../../types'

export interface IAgentConversationProps {
  step: LoginStoryStepEnum
  scenario: ILoginStoryScenario
}
