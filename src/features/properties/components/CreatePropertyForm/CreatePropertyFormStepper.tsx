import { useState, useMemo } from 'react'
import { FormProvider } from 'react-hook-form'
import { Button, Stepper } from 'design-system-eduno'

import { useCreatePropertyFormStepper } from './hooks/useCreatePropertyFormStepper'
import { PropertyTypeStep } from './steps/PropertyTypeStep'
import { AddressStep } from './steps/AddressStep'
import { BasicInfoStep } from './steps/BasicInfoStep'
import { UnitsStep } from './steps/UnitsStep'
import type { ICreatePropertyFormStepperProps } from './types'

export const CreatePropertyFormStepper = ({
  onSuccess,
  onError
}: ICreatePropertyFormStepperProps) => {
  const [activeStep, setActiveStep] = useState(1)

  const { methods, handleSubmit, isSubmitting } = useCreatePropertyFormStepper({
    onSuccess,
    onError
  })

  const handleNext = async () => {
    let isValid = false

    // Validate current step
    switch (activeStep) {
      case 1: // Property Type Step
        isValid = await methods.trigger('type')
        break
      case 2: // Address Step
        isValid = await methods.trigger(['city', 'address', 'latitude', 'longitude'])
        break
      case 3: // Basic Info Step
        isValid = await methods.trigger(['name', 'description'])
        break
      case 4: { // Units Step
        const units = methods.getValues('units')
        if (!units || units.length === 0) {
          methods.setError('units', {
            type: 'manual',
            message: 'Debes agregar al menos una unidad'
          })
          isValid = false
        } else {
          isValid = await methods.trigger('units')
        }
        break
      }
      default:
        isValid = true
    }

    if (isValid && activeStep < 4) {
      setActiveStep(prev => prev + 1)
    }
  }

  const handlePrev = () => {
    if (activeStep > 1) {
      setActiveStep(prev => prev - 1)
    }
  }

  const steps = useMemo(
    () => [
      {
        title: 'Tipo',
        content: <PropertyTypeStep />
      },
      {
        title: 'Dirección',
        content: <AddressStep />
      },
      {
        title: 'Información',
        content: <BasicInfoStep />
      },
      {
        title: 'Unidades',
        content: <UnitsStep />
      }
    ],
    []
  )

  const isOnLastStep = activeStep === steps.length
  const isOnFirstStep = activeStep === 1

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isOnLastStep) {
      handleSubmit()
    } else {
      await handleNext()
    }
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleFormSubmit} className="space-y-8">
        <Stepper
          steps={steps}
          activeStep={activeStep}
          handleNext={() => {}}
          handlePrev={() => {}}
          hideButtons
        />

        <div className="flex items-center justify-between border-t pt-6">
          <div>
            {!isOnFirstStep && (
              <Button
                type="button"
                variant="outline"
                onClick={handlePrev}
                disabled={isSubmitting}
              >
                <svg
                  className="mr-2 h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Anterior
              </Button>
            )}
          </div>

          <div className="flex gap-3">
            {!isOnLastStep && (
              <Button type="submit" disabled={isSubmitting}>
                Siguiente
                <svg
                  className="ml-2 h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Button>
            )}

            {isOnLastStep && (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Guardando...' : 'Crear Propiedad'}
              </Button>
            )}
          </div>
        </div>
      </form>
    </FormProvider>
  )
}
