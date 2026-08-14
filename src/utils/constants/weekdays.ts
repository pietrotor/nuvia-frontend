import type { TWeekday } from '@/types/schedule.types'

export const WEEKDAY_LABEL: Record<TWeekday, string> = {
  mon: 'Lunes',
  tue: 'Martes',
  wed: 'Miércoles',
  thu: 'Jueves',
  fri: 'Viernes',
  sat: 'Sábado',
  sun: 'Domingo'
}

export const WEEKDAY_SHORT: Record<TWeekday, string> = {
  mon: 'Lun',
  tue: 'Mar',
  wed: 'Mié',
  thu: 'Jue',
  fri: 'Vie',
  sat: 'Sáb',
  sun: 'Dom'
}

/** Single letter for the week strip. Two days share the M, as they do on any wall calendar. */
export const WEEKDAY_INITIAL: Record<TWeekday, string> = {
  mon: 'L',
  tue: 'M',
  wed: 'M',
  thu: 'J',
  fri: 'V',
  sat: 'S',
  sun: 'D'
}
