import { ReactNode, useMemo, useState } from 'react'

type UseStepperParams = {
  items: {
    title: string | ReactNode
    hidden?: boolean
    content: ReactNode
  }[]
  initialStep?: number
}

const useStepper = ({ items, initialStep }: UseStepperParams) => {
  const [activeStep, setActiveStep] = useState(initialStep ?? 1)

  const steps = useMemo(() => items.filter(item => !item.hidden), [items])

  const handleNext = () => {
    setActiveStep(prevActiveStep => prevActiveStep + 1)
  }

  const handleBack = () => {
    setActiveStep(prevActiveStep => prevActiveStep - 1)
  }

  const isLastStep = useMemo(
    () => activeStep === steps.length,
    [activeStep, steps.length]
  )
  const isFirstStep = useMemo(() => activeStep === 1, [activeStep])

  return {
    steps,
    activeStep,
    handleNext,
    handleBack,
    isLastStep,
    isFirstStep
  }
}

export { useStepper }
