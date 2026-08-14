import {
  Button,
  ChevronDown,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Input,
  Plus,
  Popover,
  PopoverContent,
  PopoverTrigger
} from 'design-system-eduno'
import { useState } from 'react'

import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useNotifications } from '@/hooks/useNotifications'
import { cn } from '@/utils/cn'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS, PATTERNS } from '@/utils/validations'

import { useCreateClient } from '../../services/useCreateClient'
import { useSearchClients } from '../../services/useSearchClients'
import type { IClientComboboxProps } from './types'

/**
 * Finds a client, and registers her on the spot when she is not in the book yet: the
 * walk-in who never wrote on WhatsApp is the common case at the counter, and sending the
 * receptionist to another screen to create her would lose the appointment she came for.
 */
export const ClientCombobox = ({
  value,
  onChange,
  disabled = false
}: IClientComboboxProps) => {
  const { addErrorNotification } = useNotifications()

  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [isRegistering, setIsRegistering] = useState(false)
  const [newName, setNewName] = useState('')
  const [newPhone, setNewPhone] = useState('')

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
    setNewPhone('')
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
    if (PATTERNS.phoneE164.test(search)) setNewPhone(search)
    else setNewName(search)
  }

  const isPhoneValid = PATTERNS.phoneE164.test(newPhone)
  const canRegister = newName.trim().length > 1 && isPhoneValid

  return (
    <Popover open={isOpen} onOpenChange={open => (open ? setIsOpen(true) : close())}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn(
            'w-full justify-between font-normal',
            !value && 'text-muted-foreground'
          )}
        >
          {value ? `${value.name} · ${value.phoneE164}` : 'Buscar clienta'}
          <ChevronDown className="size-4 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-[min(22rem,90vw)] p-0">
        {isRegistering ? (
          <div className="flex flex-col gap-3 p-3">
            <p className="text-sm font-medium text-foreground">Clienta nueva</p>

            <Input
              label="Nombre"
              value={newName}
              onChange={event => setNewName(event.target.value)}
              placeholder="María López"
            />

            <Input
              label="WhatsApp"
              value={newPhone}
              onChange={event => setNewPhone(event.target.value)}
              placeholder="+59171234567"
              error={
                newPhone && !isPhoneValid
                  ? MESSAGE_VALIDATION_ERRORS.invalidPhone
                  : undefined
              }
              hasError={Boolean(newPhone) && !isPhoneValid}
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
                disabled={!canRegister || createMutation.isPending}
                isLoading={createMutation.isPending}
                onClick={() =>
                  createMutation.mutate({
                    name: newName.trim(),
                    phoneE164: newPhone.trim()
                  })
                }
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

            <CommandList>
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
                    onSelect={() => {
                      onChange(client)
                      close()
                    }}
                  >
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate">{client.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {client.phoneE164}
                      </span>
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
  )
}
