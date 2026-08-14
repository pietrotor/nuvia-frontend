import type { IProfessional } from '@/features/professionals'
import { toBusinessWallClock } from '@/utils/toBusinessWallClock'

import type { IAppointment, IScheduleBlock } from '../../../../types'
import { AgendaEntryKindEnum, type IAgendaEntry } from '../../types'

interface IToAgendaEntriesInput {
  appointments: IAppointment[]
  blocks: IScheduleBlock[]
  professionals: IProfessional[]
  timeZone: string
  /**
   * The month grid orders the events of a day by duration before hour, which puts a long
   * afternoon appointment above the morning ones and makes the three visible rows look
   * arbitrary. Giving every entry the same nominal length restores chronological order;
   * the month cell only ever prints the start, and the detail panel reads the appointment
   * itself, so nothing on screen is affected.
   */
  nominalDuration?: boolean
  /**
   * Day view paints one column per professional, so a business-wide block must appear in
   * every column. Week and month share a single column: expanding there stacks identical
   * stripes on top of each other.
   */
  expandBusinessBlocks?: boolean
}

const NOMINAL_DURATION_MS = 30 * 60_000

const BUSINESS_BLOCK_RESOURCE = 'business'

/**
 * Maps the domain into what the grid draws, moving every instant to the wall clock of
 * the business. A block without a professional closes the whole business: in the day
 * view it is repeated on every column; elsewhere it is drawn once.
 */
export const toAgendaEntries = ({
  appointments,
  blocks,
  professionals,
  timeZone,
  nominalDuration = false,
  expandBusinessBlocks = true
}: IToAgendaEntriesInput): IAgendaEntry[] => {
  const endOf = (start: Date, instant: string): Date =>
    nominalDuration
      ? new Date(start.getTime() + NOMINAL_DURATION_MS)
      : toBusinessWallClock(instant, timeZone)

  const appointmentEntries = appointments.map<IAgendaEntry>(appointment => {
    const start = toBusinessWallClock(appointment.startsAt, timeZone)

    return {
      id: appointment.id,
      title: appointment.service.name,
      start,
      end: endOf(start, appointment.endsAt),
      kind: AgendaEntryKindEnum.APPOINTMENT,
      resourceId: appointment.professional.id,
      appointment
    }
  })

  const blockEntries = blocks
    .filter(block => block.isActive)
    .flatMap<IAgendaEntry>(block => {
      const columns = block.professional
        ? [block.professional.id]
        : expandBusinessBlocks
          ? professionals.map(professional => professional.id)
          : [BUSINESS_BLOCK_RESOURCE]

      const start = toBusinessWallClock(block.startsAt, timeZone)
      const title = block.reason || 'No disponible'

      return columns.map(resourceId => ({
        id: `${block.id}-${resourceId}`,
        title,
        start,
        end: endOf(start, block.endsAt),
        kind: AgendaEntryKindEnum.BLOCK,
        resourceId,
        block
      }))
    })

  return [...appointmentEntries, ...blockEntries]
}
