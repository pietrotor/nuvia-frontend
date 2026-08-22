import { Selector } from 'design-system-eduno'
import { useMemo } from 'react'

import { BranchIcon } from '@/components/BranchIcon'

import { ALL_BRANCHES_VALUE, BRANCH_SELECTOR_COPY } from './constants'
import type { IBranchSelectorProps } from './types'

/**
 * Picking which location the screen is talking about. Every option carries the branch
 * icon, so the control announces what it switches before it is opened — the agenda and
 * the team read the same way.
 */
export const BranchSelector = ({
  branches,
  value,
  onChange,
  allLabel,
  ariaLabel = BRANCH_SELECTOR_COPY.ariaLabel,
  placeholder = BRANCH_SELECTOR_COPY.placeholder,
  className
}: IBranchSelectorProps) => {
  const options = useMemo(() => {
    const branchOptions = branches.map(branch => ({
      value: branch.id,
      label: (
        <span className="flex min-w-0 items-center gap-2">
          <BranchIcon />
          <span className="truncate">{branch.name}</span>
        </span>
      )
    }))

    if (!allLabel) return branchOptions

    return [
      {
        value: ALL_BRANCHES_VALUE,
        label: (
          <span className="flex min-w-0 items-center gap-2">
            <BranchIcon />
            <span className="truncate">{allLabel}</span>
          </span>
        )
      },
      ...branchOptions
    ]
  }, [allLabel, branches])

  return (
    <div className={className}>
      <Selector
        options={options}
        value={value ?? (allLabel ? ALL_BRANCHES_VALUE : undefined)}
        onValueChange={next =>
          onChange(next === ALL_BRANCHES_VALUE ? null : next)
        }
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
    </div>
  )
}
