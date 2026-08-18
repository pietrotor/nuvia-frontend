import { useCallback, useState } from 'react'

import {
  reorderProfessionalIds,
  reorderVisibleProfessionalIds
} from '../../utils/reorderProfessionalIds'
import { sortProfessionalsByOrder } from '../../utils/sortProfessionalsByOrder'

const STORAGE_KEY = 'nuvia.agendaProfessionalOrder'

const readOrder = (): string[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (
      !Array.isArray(parsed) ||
      parsed.some(item => typeof item !== 'string')
    ) {
      return []
    }

    return parsed as string[]
  } catch {
    return []
  }
}

const writeOrder = (orderIds: string[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orderIds))
  } catch {
    // Private mode / blocked storage: keep the choice in memory for this session.
  }
}

/**
 * Owner preference for how professional columns appear in the agenda day view.
 * Lives in localStorage for now; the calendar only consumes the sorted list.
 */
export const useAgendaProfessionalOrder = () => {
  const [orderIds, setOrderIds] = useState<string[]>(readOrder)

  const setOrder = useCallback((next: string[]) => {
    setOrderIds(next)
    writeOrder(next)
  }, [])

  const sortProfessionals = useCallback(
    <T extends { id: string }>(professionals: T[]): T[] =>
      sortProfessionalsByOrder(professionals, orderIds),
    [orderIds]
  )

  /** Full-list reorder (order sheet): moves within the ids being edited. */
  const reorder = useCallback(
    (activeId: string, overId: string) => {
      setOrderIds(prev => {
        const next = reorderProfessionalIds(prev, activeId, overId)
        writeOrder(next)
        return next
      })
    },
    []
  )

  /**
   * Column-header reorder: only the professionals on screen move; everyone else
   * keeps their relative place in the saved list.
   */
  const reorderVisible = useCallback(
    (visibleIds: string[], activeId: string, overId: string) => {
      setOrderIds(prev => {
        const next = reorderVisibleProfessionalIds(
          prev,
          visibleIds,
          activeId,
          overId
        )
        writeOrder(next)
        return next
      })
    },
    []
  )

  /**
   * Appends professionals that are not stored yet. Does not prune: another branch
   * may still need ids that are not on the floor being looked at.
   */
  const syncWithProfessionals = useCallback((professionalIds: string[]) => {
    setOrderIds(prev => {
      const missing = professionalIds.filter(id => !prev.includes(id))
      if (missing.length === 0) return prev
      const next = [...prev, ...missing]
      writeOrder(next)
      return next
    })
  }, [])

  return {
    orderIds,
    setOrder,
    sortProfessionals,
    reorder,
    reorderVisible,
    syncWithProfessionals
  }
}
