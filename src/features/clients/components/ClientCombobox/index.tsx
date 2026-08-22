import {
  Button,
  ChevronDown,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  ErrorField,
  Input,
  Plus,
  Popover,
  PopoverContent,
  PopoverTrigger
} from 'design-system-eduno'
import { useId, useState } from 'react'

import { InitialsAvatar } from '@/components/table-cells'
import { PhoneDisplay } from '@/components/PhoneDisplay'
import { PhoneE164Field } from '@/components/PhoneE164Field'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { useNotifications } from '@/hooks/useNotifications'
import { cn } from '@/utils/cn'
import { getApiError } from '@/utils/getApiError'
import { parsePhoneDraft } from '@/utils/phone'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { useCreateClient } from '../../services/useCreateClient'
import { useSearchClients } from '../../services/useSearchClients'
import { CLIENTS_COPY } from '../../constants'
import type { IClientComboboxProps } from './types'

/**
 * Finds a client, and registers her on the spot when she is not in the book yet: the
 * walk-in who never wrote on WhatsApp is the common case at the counter, and sending the
 * receptionist to another screen to create her would lose the appointment she came for.
 */
export const ClientCombobox = ({
  value,
  onChange,
  disabled = false,
  error,
  hasError = false
}: IClientComboboxProps) => {
  const { addErrorNotification } = useNotifications()
  const { countryCode, isReady } = useBusinessCountry()
  const listId = useId()

  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [isRegistering, setIsRegistering] = useState(false)
  const [newName, setNewName] = useState('')
  const [newPhone, setNewPhone] = useState<string | null>(null)
  const [nameError, setNameError] = useState<string>()
  const [phoneError, setPhoneError] = useState<string>()

  const debouncedSearch = useDebouncedValue(search)

  const clientsQuery = useSearchClients({
    search: debouncedSearch,
    enabled: isOpen
  })

  const close = () => {
    setIsOpen(false)
    setSearch('')
    setIsRegistering(false)
    setNewName('')
    setNewPhone(null)
    setNameError(undefined)
    setPhoneError(undefined)
  }

  const createMutation = useCreateClient({
    config: {
      onSuccess: client => {
        onChange(client)
        close()
      },
      onError: error => addErrorNotification(getApiError(error).message)
    }
  })

  // The term is used as the starting point: whoever typed a name gets it prefilled.
  const startRegistering = () => {
    setIsRegistering(true)
    const parsedPhone = parsePhoneDraft(search, countryCode, countryCode)
    if (parsedPhone.e164) setNewPhone(parsedPhone.e164)
    else setNewName(search)
  }

  const isPhoneBlocked = !isReady && !newPhone
  const registerClient = () => {
    const nextNameError =
      newName.trim().length > 1
        ? undefined
        : MESSAGE_VALIDATION_ERRORS.tooShort(2)
    const nextPhoneError = newPhone
      ? undefined
      : MESSAGE_VALIDATION_ERRORS.invalidPhone

    setNameError(nextNameError)
    setPhoneError(nextPhoneError)
    if (nextNameError || nextPhoneError || !newPhone) return

    createMutation.mutate({
      name: newName.trim(),
      phoneE164: newPhone
    })
  }

  return (
    <div>
      <Popover
        modal
        open={isOpen}
        onOpenChange={open => (open ? setIsOpen(true) : close())}
      >
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={isOpen}
            aria-controls={listId}
            aria-invalid={hasError || Boolean(error)}
            disabled={disabled}
            className={cn(
              'h-11 w-full justify-between bg-background px-3 font-normal',
              !value && 'text-muted-foreground',
              (hasError || error) && 'border-destructive'
            )}
          >
          {value ? (
            <span className="flex min-w-0 items-center gap-2.5 text-left">
              <InitialsAvatar name={value.name} />
              <span className="min-w-0">
                <span className="block truncate font-medium text-foreground">
                  {value.name}
                </span>
                <PhoneDisplay
                  phoneE164={value.phoneE164}
                  businessCountry={countryCode}
                  className="text-xs text-muted-foreground"
                />
              </span>
            </span>
          ) : (
            'Buscar clienta'
          )}
          <ChevronDown aria-hidden className="size-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-[min(24rem,calc(100vw-2rem))] p-0"
      >
        {isRegistering ? (
          <div className="flex flex-col gap-3 p-3">
            <p className="text-sm font-medium text-foreground">Clienta nueva</p>

            <Input
              label="Nombre"
              value={newName}
              onChange={event => {
                setNewName(event.target.value)
                setNameError(undefined)
              }}
              placeholder="María López"
              error={nameError}
              hasError={Boolean(nameError)}
            />

            <PhoneE164Field
              id="client-combobox-phone"
              label="WhatsApp"
              value={newPhone}
              onChange={next => {
                setNewPhone(next)
                setPhoneError(undefined)
              }}
              defaultCountry={countryCode}
              disabled={createMutation.isPending || isPhoneBlocked}
              countrySelectorDisabled={isPhoneBlocked}
              required
              error={phoneError}
            />

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setIsRegistering(false)}
                disabled={createMutation.isPending}
                fullWidth
              >
                Volver
              </Button>
              <Button
                disabled={createMutation.isPending}
                isLoading={createMutation.isPending}
                onClick={registerClient}
                fullWidth
              >
                Guardar
              </Button>
            </div>
          </div>
        ) : (
          /* The match runs on the API, so the list is shown exactly as it comes. */
          <Command shouldFilter={false}>
            <CommandInput
              value={search}
              onValueChange={setSearch}
              placeholder="Nombre o número"
            />

            <CommandList
              id={listId}
              className="max-h-72 overflow-y-auto overscroll-contain [scrollbar-gutter:stable]"
              onWheelCapture={event => event.stopPropagation()}
              onTouchMoveCapture={event => event.stopPropagation()}
            >
              {clientsQuery.isLoading ? (
                <p className="p-4 text-sm text-muted-foreground">Buscando…</p>
              ) : (
                <CommandEmpty>Ninguna clienta con ese dato.</CommandEmpty>
              )}

              <CommandGroup>
                {(clientsQuery.data?.data ?? []).map(client => (
                  <CommandItem
                    key={client.id}
                    value={client.id}
                    className="min-h-12 cursor-pointer gap-3 px-2.5 py-2"
                    onSelect={() => {
                      onChange(client)
                      close()
                    }}
                  >
                    <InitialsAvatar
                      name={client.name}
                      className="size-9 text-xs"
                    />
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate font-medium text-foreground">
                        {client.name ?? CLIENTS_COPY.unnamedClient}
                      </span>
                      <PhoneDisplay
                        phoneE164={client.phoneE164}
                        businessCountry={countryCode}
                        className="text-xs text-muted-foreground"
                      />
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>

            <div className="border-t border-border p-1">
              <Button variant="ghost" onClick={startRegistering} fullWidth>
                <Plus className="size-4" />
                Registrar clienta nueva
              </Button>
            </div>
          </Command>
        )}
        </PopoverContent>
      </Popover>
      <ErrorField error={error} />
    </div>
  )
}
