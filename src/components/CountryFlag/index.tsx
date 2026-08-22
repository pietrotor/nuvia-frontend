import { cn } from '@/utils/cn'

/**
 * Flags resolve to emitted asset URLs instead of inlined React SVG components: the whole
 * 3x2 set is several megabytes of source, and a phone field only ever paints the handful
 * of flags actually on screen.
 */
const FLAG_URLS = import.meta.glob<string>(
  '/node_modules/country-flag-icons/3x2/*.svg',
  { query: '?url', import: 'default', eager: true }
)

const flagUrlByCountry = new Map<string, string>(
  Object.entries(FLAG_URLS).map(([path, url]) => [
    path.slice(path.lastIndexOf('/') + 1, -'.svg'.length).toUpperCase(),
    url
  ])
)

interface ICountryFlagProps {
  countryCode: string | undefined
  /** Country name, used as the accessible label when the flag carries meaning. */
  title?: string
  className?: string
}

export const CountryFlag = ({
  countryCode,
  title,
  className
}: ICountryFlagProps) => {
  const url = countryCode
    ? flagUrlByCountry.get(countryCode.toUpperCase())
    : undefined

  const shape = cn(
    'h-3.5 w-5 shrink-0 rounded-[2px] object-cover',
    className
  )

  if (!url) {
    return (
      <span
        aria-hidden
        className={cn(shape, 'bg-muted ring-1 ring-inset ring-border')}
      />
    )
  }

  return (
    <img
      src={url}
      alt={title ?? ''}
      title={title}
      loading="lazy"
      decoding="async"
      className={cn(shape, 'ring-1 ring-inset ring-black/10')}
    />
  )
}
