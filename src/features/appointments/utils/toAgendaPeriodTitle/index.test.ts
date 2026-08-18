import { describe, expect, it } from 'vitest'

import { AgendaViewEnum } from '../../types'
import { toAgendaPeriodTitle } from './index'

// Monday 17 August 2026, the day the grid opens on in the fixtures.
const monday = new Date(2026, 7, 17)

describe('toAgendaPeriodTitle', () => {
  it('names the day the way somebody would say it', () => {
    expect(
      toAgendaPeriodTitle({ date: monday, view: AgendaViewEnum.DAY })
    ).toBe('Lunes 17 de agosto')
  })

  it('shortens the day for a phone', () => {
    expect(
      toAgendaPeriodTitle({
        date: monday,
        view: AgendaViewEnum.DAY,
        isCompact: true
      })
    ).toBe('Lun 17 ago')
  })

  it('says a week inside one month without repeating the month', () => {
    expect(
      toAgendaPeriodTitle({ date: monday, view: AgendaViewEnum.WEEK })
    ).toBe('17 – 23 de agosto de 2026')
  })

  it('names both months when the week straddles them', () => {
    // Monday 31 August 2026 runs into September.
    expect(
      toAgendaPeriodTitle({
        date: new Date(2026, 7, 31),
        view: AgendaViewEnum.WEEK
      })
    ).toBe('31 ago – 6 sept de 2026')
  })

  it('names the month with its year', () => {
    expect(
      toAgendaPeriodTitle({ date: monday, view: AgendaViewEnum.MONTH })
    ).toBe('Agosto de 2026')
  })
})
