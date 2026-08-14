import { useCallback, useMemo, useState } from 'react'

import { useBranches } from '../../services/useBranches'
import type { IBranch } from '../../types'

const STORAGE_KEY = 'nuvia.activeBranchId'

/**
 * The branch the panel works on. With one location the choice is invisible; with several
 * the owner picks in the agenda header (and anywhere else that mounts this hook) and the
 * choice sticks in localStorage so Professionals and Agenda stay on the same floor.
 *
 * @returns The selected branch, or the primary / first active one when nothing is stored
 * yet. Null while the list travels, or if every location was deactivated.
 */
export const useActiveBranch = () => {
  const query = useBranches({ params: { activeOnly: true } })
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY)
    } catch {
      return null
    }
  })

  const branches = useMemo(() => query.data ?? [], [query.data])

  const branch = useMemo<IBranch | null>(() => {
    if (branches.length === 0) return null

    if (selectedId) {
      const match = branches.find(candidate => candidate.id === selectedId)
      if (match) return match
    }

    return (
      branches.find(candidate => candidate.isPrimary) ?? branches[0] ?? null
    )
  }, [branches, selectedId])

  const setBranchId = useCallback((branchId: string) => {
    setSelectedId(branchId)
    try {
      localStorage.setItem(STORAGE_KEY, branchId)
    } catch {
      // Private mode / blocked storage: keep the choice in memory for this session.
    }
  }, [])

  return {
    branch,
    branches,
    setBranchId,
    /** Only useful when the business actually has more than one floor. */
    showSelector: branches.length > 1,
    isLoading: query.isLoading,
    error: query.error
  }
}
