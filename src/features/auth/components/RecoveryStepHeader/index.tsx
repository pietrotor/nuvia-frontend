import { Typography } from 'design-system-eduno'
import type { ElementType, ReactNode } from 'react'

interface IRecoveryStepHeaderProps {
  icon: ElementType
  eyebrow: string
  title: string
  children: ReactNode
}

export const RecoveryStepHeader = ({
  icon: Icon,
  eyebrow,
  title,
  children
}: IRecoveryStepHeaderProps) => (
  <header className="flex flex-col gap-4">
    <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
      <Icon className="size-5" aria-hidden />
    </div>

    <div className="flex flex-col gap-1.5">
      <p className="text-xs font-semibold text-primary">{eyebrow}</p>
      <Typography variant="h1" className="text-balance text-2xl font-semibold">
        {title}
      </Typography>
      <div className="text-pretty text-sm leading-relaxed text-muted-foreground">
        {children}
      </div>
    </div>
  </header>
)
