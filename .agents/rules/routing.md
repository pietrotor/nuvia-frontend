---
description: Definición de rutas, lazy loading, guards y navegación programática
activation: paths
paths:
  - "src/routes/**"
  - "src/features/**/routes/**"
---

# Routing

Todas las rutas se definen en `src/routes/router.tsx` con `createBrowserRouter`. Las páginas viven en `features/{feature}/routes/{Nombre}Page/` y el router las trae con `lazy`.

```tsx
{
  id: AdminRoutesEnum.APPOINTMENTS_CALENDAR,
  path: 'appointments',
  lazy: async () => {
    const { AppointmentsCalendarPage } = await import('@/features/appointments/routes')
    return { element: <AppointmentsCalendarPage /> }
  },
  handle: { breadcrumb: 'Agenda' }
}
```

El `path` y el nombre del componente van en inglés; el `breadcrumb`, que lo lee el usuario, en español.

Reglas:

- **Siempre `lazy`** para páginas. Nada de importar una página al tope de `router.tsx`: se va todo al bundle inicial.
- Toda ruta con navegación programática o breadcrumb lleva `id` tomado de `AdminRoutesEnum`.
- El `breadcrumb` se declara en `handle`, no se calcula en el layout.

## El enum, el router y el resolver van juntos

Agregar una entrada a `AdminRoutesEnum` sin su ruta real produce links rotos. Cuando toques rutas, los tres
lados se actualizan en el mismo cambio: el enum, la definición en `router.tsx`, y `resolveRoutePath` en
`@/utils/helpers`.

Lo mismo para el sidebar: un item de menú que apunta a una ruta que no existe es un bug, no un placeholder.

## Navegación

Usá `routerManager.to({ name: AdminRoutesEnum.APPOINTMENTS_CALENDAR })` o `<Link>` con el path resuelto.
No escribas paths a mano (`navigate('/app/citas')`).

## Guards

- `ProtectedRoute` envuelve todo lo autenticado (`/app`): valida token, rehidrata el usuario y verifica rol.
- `GuestRoute` envuelve login: si ya hay sesión, redirige al home.
- Las rutas que solo puede ver el `owner` (configuración del negocio) validan rol en el guard, no
  escondiendo el botón. Ocultar la UI no es autorización.

## Rutas públicas

La página de reservas del negocio (E9, link de bio de Instagram) es una ruta **pública**, sin layout de
admin y sin guard. Mobile-first y liviana. Si el servicio requiere seña, deriva a WhatsApp — no cobra
en la web.
