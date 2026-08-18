import { ENTER_EASE } from '../../../constants'

export const BUBBLE_MOTION = {
  initial: { opacity: 0, y: 10, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, scale: 0.97 },
  transition: { duration: 0.22, ease: ENTER_EASE }
}
