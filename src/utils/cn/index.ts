type TClassValue = string | false | null | undefined

/** Joins conditional class names. No conflict resolution: callers own their classes. */
export const cn = (...classes: TClassValue[]): string =>
  classes.filter(Boolean).join(' ')
