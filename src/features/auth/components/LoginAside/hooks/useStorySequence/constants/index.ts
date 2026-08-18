import { LoginStoryStepEnum } from '../../../../../types'

export const STEP_ORDER: LoginStoryStepEnum[] = [
  LoginStoryStepEnum.IDLE,
  LoginStoryStepEnum.CLIENT,
  LoginStoryStepEnum.TYPING,
  LoginStoryStepEnum.ASSISTANT,
  LoginStoryStepEnum.BOOKED
]

export const STEP_DURATION_MS: Record<LoginStoryStepEnum, number> = {
  [LoginStoryStepEnum.IDLE]: 400,
  [LoginStoryStepEnum.CLIENT]: 950,
  [LoginStoryStepEnum.TYPING]: 1000,
  [LoginStoryStepEnum.ASSISTANT]: 1150,
  [LoginStoryStepEnum.BOOKED]: 3000
}
