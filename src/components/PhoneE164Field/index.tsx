import {
  Check,
  ChevronDown,
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  ErrorField,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  ScrollArea
} from 'design-system-eduno'
import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState
} from 'react'
import type { CountryCode } from 'libphonenumber-js'

import { CountryFlag } from '@/components/CountryFlag'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { cn } from '@/utils/cn'
import { PATTERNS } from '@/utils/validations'
import {
  buildPhoneDraftFromE164,
  filterPhoneCountries,
  findPhoneCountry,
  getExampleNationalNumber,
  normalizePhoneToE164,
  parsePhoneDraft,
  type IPhoneCountry
} from '@/utils/phone'

import { PHONE_E164_FIELD_COPY } from './constants'
import type { IPhoneE164FieldProps } from './types'

export const PhoneE164Field = forwardRef<HTMLInputElement, IPhoneE164FieldProps>(
  (
    {
      value,
      onChange,
      defaultCountry,
      disabled = false,
      countrySelectorDisabled = false,
      error,
      label = PHONE_E164_FIELD_COPY.label,
      required = false,
      id,
      name,
      onBlur
    },
    ref
  ) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const listId = `${inputId}-countries`
    const errorId = `${inputId}-error`
    const telInputRef = useRef<HTMLInputElement>(null)

    useImperativeHandle(ref, () => telInputRef.current as HTMLInputElement)

    const { countryCode, isReady } = useBusinessCountry()
    const effectiveDefaultCountry = defaultCountry ?? countryCode
    const isCountryReady = defaultCountry != null || isReady
    const hasStoredE164 = Boolean(value && PATTERNS.phoneE164.test(value))

    const [isCountryOpen, setIsCountryOpen] = useState(false)
    const [countrySearch, setCountrySearch] = useState('')
    const [selectedCountry, setSelectedCountry] =
      useState<CountryCode>(effectiveDefaultCountry)
    const [nationalDraft, setNationalDraft] = useState('')

    useEffect(() => {
      if (!isCountryReady && !hasStoredE164) return

      const draft = buildPhoneDraftFromE164(value, effectiveDefaultCountry)
      setSelectedCountry(draft.country)
      setNationalDraft(draft.nationalNumber)
    }, [value, effectiveDefaultCountry, isCountryReady, hasStoredE164])

    useEffect(() => {
      if (!isCountryReady || value) return
      setSelectedCountry(effectiveDefaultCountry)
    }, [effectiveDefaultCountry, isCountryReady, value])

    const selectedCountryMeta = findPhoneCountry(selectedCountry)
    const filteredCountries = filterPhoneCountries(countrySearch)
    const isSelectorDisabled = disabled || countrySelectorDisabled
    const hasError = Boolean(error)

    const commitDraft = () => {
      if (!isCountryReady && !hasStoredE164) return

      const normalized = normalizePhoneToE164(nationalDraft, selectedCountry)
      onChange(normalized)
    }

    const handleNationalChange = (nextValue: string) => {
      const parsed = parsePhoneDraft(
        nextValue,
        selectedCountry,
        effectiveDefaultCountry
      )

      setNationalDraft(parsed.nationalNumber)
      setSelectedCountry(parsed.country)

      if (parsed.e164) {
        onChange(parsed.e164)
      } else if (!nextValue.trim()) {
        onChange(null)
      } else if (isCountryReady || hasStoredE164) {
        onChange(null)
      }
    }

    const handleCountrySelect = (country: IPhoneCountry) => {
      setSelectedCountry(country.code)
      setIsCountryOpen(false)
      setCountrySearch('')
      // Focus returns to the number so picking a country never dead-ends the keyboard.
      telInputRef.current?.focus()

      if (!nationalDraft.trim()) return

      const normalized = normalizePhoneToE164(nationalDraft, country.code)
      if (isCountryReady || hasStoredE164) {
        onChange(normalized)
      }
    }

    const handleBlur = () => {
      commitDraft()
      onBlur?.()
    }

    return (
      <div className="grid w-full items-start">
        <Label htmlFor={inputId}>
          {label}
          {required ? <span className="ml-0.5 text-destructive">*</span> : null}
        </Label>

        {/*
          The country trigger is a sibling of the input rather than absolutely positioned
          content inside it: its width changes with the calling code, and the design system
          input reserves a fixed 36px for `startContent`, which the prefix would overlap.
        */}
        <div
          className={cn(
            'flex w-full items-stretch overflow-hidden rounded-md border border-input bg-transparent shadow-sm transition-colors',
            // Matches the design system input height on desktop while keeping a 44px
            // touch target on small screens.
            'min-h-11 md:min-h-0',
            'focus-within:border-primary',
            hasError && 'border-destructive focus-within:border-destructive',
            disabled && 'cursor-not-allowed opacity-50'
          )}
        >
          <Popover
            modal
            open={isCountryOpen}
            onOpenChange={open => {
              setIsCountryOpen(open)
              if (!open) setCountrySearch('')
            }}
          >
            <PopoverTrigger asChild>
              <button
                type="button"
                disabled={isSelectorDisabled}
                aria-label={PHONE_E164_FIELD_COPY.countryTriggerLabel}
                aria-haspopup="listbox"
                aria-expanded={isCountryOpen}
                aria-controls={listId}
                className={cn(
                  'flex shrink-0 items-center gap-1.5 border-r border-input px-3 text-sm tabular-nums text-foreground transition-colors',
                  'hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none',
                  'disabled:cursor-not-allowed disabled:hover:bg-transparent'
                )}
              >
                <CountryFlag
                  countryCode={selectedCountry}
                  title={selectedCountryMeta?.name}
                />
                <span>+{selectedCountryMeta?.callingCode ?? '—'}</span>
                <ChevronDown aria-hidden className="size-3.5 opacity-60" />
              </button>
            </PopoverTrigger>

            <PopoverContent
              align="start"
              className="w-[min(22rem,calc(100vw-2rem))] p-0"
            >
              <Command shouldFilter={false}>
                <CommandInput
                  value={countrySearch}
                  onValueChange={setCountrySearch}
                  placeholder={PHONE_E164_FIELD_COPY.countrySearchPlaceholder}
                />

                <ScrollArea className="max-h-72">
                  <CommandList id={listId}>
                    <CommandEmpty>
                      {PHONE_E164_FIELD_COPY.countryEmpty}
                    </CommandEmpty>

                    {filteredCountries.map(country => (
                      <CommandItem
                        key={country.code}
                        value={country.code}
                        className="min-h-11 cursor-pointer gap-2.5"
                        onSelect={() => handleCountrySelect(country)}
                      >
                        <CountryFlag countryCode={country.code} />
                        <span className="min-w-0 flex-1 truncate">
                          {country.name}
                        </span>
                        <span className="shrink-0 tabular-nums text-muted-foreground">
                          +{country.callingCode}
                        </span>
                        <Check
                          aria-hidden
                          className={cn(
                            'size-4 shrink-0',
                            country.code === selectedCountry
                              ? 'opacity-100'
                              : 'opacity-0'
                          )}
                        />
                      </CommandItem>
                    ))}
                  </CommandList>
                </ScrollArea>
              </Command>
            </PopoverContent>
          </Popover>

          <input
            id={inputId}
            ref={telInputRef}
            type="tel"
            name={name}
            disabled={disabled}
            required={required}
            value={nationalDraft}
            placeholder={getExampleNationalNumber(selectedCountry)}
            onChange={event => handleNationalChange(event.target.value)}
            onBlur={handleBlur}
            autoComplete="tel-national"
            inputMode="tel"
            aria-invalid={hasError}
            aria-describedby={hasError ? errorId : undefined}
            className={cn(
              'min-w-0 flex-1 bg-transparent px-3 py-[8.5px] text-base tabular-nums text-foreground outline-none',
              'placeholder:text-muted-foreground md:text-sm',
              'disabled:cursor-not-allowed'
            )}
          />
        </div>

        <div id={errorId}>
          <ErrorField error={error} />
        </div>
      </div>
    )
  }
)

PhoneE164Field.displayName = 'PhoneE164Field'
