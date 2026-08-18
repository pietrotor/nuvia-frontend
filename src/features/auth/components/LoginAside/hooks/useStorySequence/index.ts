import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

import { LOGIN_STORY_SCENARIOS } from '../../../../constants'
import { LoginStoryStepEnum } from '../../../../types'
import { STEP_DURATION_MS, STEP_ORDER } from './constants'

/**
 * Drives the login poster loop and rotates the example it plays. Whoever asked the system
 * for less movement gets the end of the story instead — the full day, already booked —
 * and no timer at all.
 */
export const useStorySequence = () => {
  const prefersReducedMotion = useReducedMotion()
  const [{ stepIndex, scenarioIndex }, setState] = useState({
    stepIndex: 0,
    scenarioIndex: 0
  })

  useEffect(() => {
    if (prefersReducedMotion) return

    const timer = window.setTimeout(() => {
      setState(current => {
        const nextStep = (current.stepIndex + 1) % STEP_ORDER.length

        return {
          stepIndex: nextStep,
          // A different example only once the day has been read, never mid sentence.
          scenarioIndex:
            nextStep === 0
              ? (current.scenarioIndex + 1) % LOGIN_STORY_SCENARIOS.length
              : current.scenarioIndex
        }
      })
    }, STEP_DURATION_MS[STEP_ORDER[stepIndex]])

    return () => window.clearTimeout(timer)
  }, [stepIndex, prefersReducedMotion])

  return {
    step: prefersReducedMotion
      ? LoginStoryStepEnum.BOOKED
      : STEP_ORDER[stepIndex],
    scenario: LOGIN_STORY_SCENARIOS[scenarioIndex]
  }
}
