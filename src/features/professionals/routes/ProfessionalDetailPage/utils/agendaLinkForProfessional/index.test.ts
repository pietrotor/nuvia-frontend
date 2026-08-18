import { DateTime } from 'luxon'
import { describe, expect, it } from 'vitest'

import { agendaLinkForProfessional } from './index'

describe('agendaLinkForProfessional', () => {
  it('links to the day view of the agenda filtered by the professional', () => {
    expect(
      agendaLinkForProfessional({
        professionalId: 'professional-1',
        timeZone: 'America/La_Paz',
        now: DateTime.fromISO('2026-08-17T14:00:00.000Z')
      })
    ).toBe('/app?view=day&date=2026-08-17&professionalIds=professional-1')
  })

  it('takes the day from the business timezone, not from the browser', () => {
    // 02:00Z on the 18th is still the 17th at the salon.
    const now = DateTime.fromISO('2026-08-18T02:00:00.000Z')

    expect(
      agendaLinkForProfessional({
        professionalId: 'professional-1',
        timeZone: 'America/La_Paz',
        now
      })
    ).toContain('date=2026-08-17')
    expect(
      agendaLinkForProfessional({
        professionalId: 'professional-1',
        timeZone: 'UTC',
        now
      })
    ).toContain('date=2026-08-18')
  })
})
