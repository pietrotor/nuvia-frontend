---
description: Reparto entre estado de servidor, estado cliente y estado de URL
activation: paths
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---

# Estado

Tres tipos de estado, tres herramientas. Elegir mal es la causa más común de bugs de datos viejos.

| Tipo | Herramienta |
|---|---|
| Datos del servidor | TanStack Query |
| Estado cliente transversal (sesión, preferencias de UI) | Zustand |
| Filtros, paginación, tabs, búsqueda | URL (search params) |
| Estado de un solo componente | `useState` |

**No usamos React Context** para estado de aplicación. No hay ningún `createContext` en el proyecto y no lo agregues: si algo se comparte entre features, es un store de Zustand.

## No copies datos del servidor a un store

```ts
// MAL — dos fuentes de verdad que se desincronizan
const { data: appointments } = useAppointments()
useEffect(() => { setAppointmentsInStore(appointments) }, [appointments])

// BIEN — el hook es la fuente de verdad, se consume donde se necesite
const { data: appointments } = useAppointments()
```

La excepción justificada es el usuario autenticado, que vive en `useAuthStore` porque lo consultan guards y layouts fuera del árbol de una query.

## Zustand

Un store por concern, en `features/{feature}/store/use{Nombre}Store/index.ts`, con la interfaz del store en `types/`. Selectores para leer, para no re-renderizar de más:

```ts
// BIEN
const user = useAuthStore(state => state.user)
// evitable cuando solo necesitás un campo
const { user, setUser, clearUser, hasRole } = useAuthStore()
```

## Sesión

El token vive en cookie (`js-cookie`, nombre en `@/config`); el usuario se rehidrata pidiéndolo a la API en el guard de rutas. No guardes el token en `localStorage` ni el usuario completo en la cookie.

**Si la sesión sirve o no lo decide `useSessionUser`, nunca el store.** El store es memoria: después de
cada recarga está vacío aunque la cookie siga viva, así que un flag tipo `isAuthenticated` guardado ahí
contesta que no para una sesión perfectamente válida. `useSessionUser` cambia el token por el usuario en
`/auth/me` y devuelve un único veredicto (`anonymous` / `resolving` / `unreachable` / `authenticated`)
que **todos** los guards obedecen: dos guards que leen la sesión por su cuenta terminan rebotando a la
dueña entre el login y el panel. Y solo un 401/403 borra la cookie — un backend caído no es una sesión
vencida.

## Filtros y paginación en la URL

Los listados (agenda, señas pendientes, conversaciones) sincronizan sus filtros con la URL, así la dueña
puede compartir o recargar una vista sin perderla. Usá el `usePagination` de `@/hooks` (el que sincroniza
con la URL), no reimplementes uno con `useState`.
