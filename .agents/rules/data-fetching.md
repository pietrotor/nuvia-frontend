---
description: Cliente HTTP, servicios y hooks de TanStack Query
activation: paths
paths:
  - "src/features/**/services/**"
  - "src/lib/**"
---

# Data fetching

## Un solo cliente HTTP

Todo request pasa por `apiClient` de `@/lib/axios`, que ya inyecta el `Authorization: Bearer` desde la cookie y trae el `baseURL` con el prefijo `/api/v1`. **Prohibido** importar `axios` directo o usar `fetch()` en un componente o servicio: se saltea el token, el `baseURL` y los interceptores.

## Servicio = función API + hook, colocados

Un archivo por operación, en `services/use{Operacion}/index.ts`, con la función que habla con la API y el hook que la envuelve:

```ts
export const getAppointments = async (params: IAppointmentsParams): Promise<IAppointment[]> => {
  const response = await apiClient.get<IAppointment[]>('/appointments', { params })
  return response.data
}

export const useAppointments = ({ params, config }: IUseAppointmentsOptions = {}) => {
  return useQuery({
    queryKey: ['appointments', params],
    queryFn: () => getAppointments(params),
    ...config
  })
}
```

Las mutaciones siguen el mismo patrón con `useMutation` y `MutationConfig`. Los tipos `QueryConfig` y `MutationConfig` salen de `@/lib/react-query`; no redefinas los tipos de opciones en cada hook.

## Query keys

Array que empieza por el recurso en plural y sigue con lo que lo identifica: `['appointments']`,
`['appointments', { status }]`, `['appointment', id]`. Nada de strings concatenados
(`` `appointments-${id}` ``): rompen la invalidación por prefijo.

Después de una mutación, invalidá explícitamente lo que quedó viejo:

```ts
const queryClient = useQueryClient()
useVerifyDeposit({
  config: { onSuccess: () => queryClient.invalidateQueries({ queryKey: ['appointments'] }) }
})
```

Ojo con los defaults del cliente (`staleTime: Infinity`, `retry: false`): sin invalidación explícita, los
datos no se refrescan nunca. Para datos que cambian por eventos externos —comprobantes de seña, bandeja
de conversaciones— pasá un `staleTime` corto o un `refetchInterval` en el hook.

## Los componentes no hablan con la API

Un componente consume hooks, no funciones API. Si ves `getAppointments()` llamado desde un `.tsx`, falta el
hook.

## Errores

El manejo de errores de una mutación vive en el `onError` del hook o del componente que la usa, con
`toast.error` de Sonner. No dejes un `catch` vacío ni un `console.log` como manejo de error.

La API devuelve siempre `{ statusCode, code, message }` y, en errores de validación, `details: string[]`.
Mostrá el `message` (ya viene en español) y usá el `code` para decidir qué hacer; no inventes un texto
propio ni parsees el mensaje.
