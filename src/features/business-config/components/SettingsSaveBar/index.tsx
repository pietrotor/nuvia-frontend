import { Button, CardFooter } from 'design-system-eduno'

import { cn } from '@/utils/cn'

import { BUSINESS_CONFIG_COPY } from '../../constants'

import type { ISettingsSaveBarProps } from './types'

const { saveBar } = BUSINESS_CONFIG_COPY

/**
 * Always in the same place, and it says out loud whether there is anything pending. A bar
 * that only appears once the form is dirty is cheaper, but it asks the owner to notice
 * something arriving at the bottom of a long page; this one is simply always there and
 * sticks to the edge of the screen so the FAQ list never buries it.
 */
export const SettingsSaveBar = ({
  isDirty,
  isPending,
  onDiscard
}: ISettingsSaveBarProps) => (
  <CardFooter className="sticky bottom-0 justify-between gap-3 border-t border-border bg-card px-4 pb-4 pt-4 sm:px-6">
    <p
      className={cn(
        'text-sm',
        isDirty ? 'font-medium text-foreground' : 'text-muted-foreground'
      )}
      aria-live="polite"
    >
      {isDirty ? saveBar.dirty : saveBar.clean}
    </p>

    <div className="flex shrink-0 items-center gap-2">
      {isDirty ? (
        <Button
          type="button"
          variant="ghost"
          onClick={onDiscard}
          disabled={isPending}
        >
          {saveBar.discard}
        </Button>
      ) : null}
      <Button
        type="submit"
        isLoading={isPending}
        disabled={!isDirty || isPending}
      >
        {saveBar.save}
      </Button>
    </div>
  </CardFooter>
)
