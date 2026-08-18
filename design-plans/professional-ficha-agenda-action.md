# La acción primaria de la ficha del profesional es ver su día en la agenda

Written against: `nuvia-frontend` @ `f198a8f` (working tree con modificaciones sin commitear — ver Uncertainty)

Status: **implementado** junto con `professional-ficha-tabs.md`. `pnpm lint`, `pnpm build` y
`pnpm test` en verde. Queda pendiente lo único que no se puede verificar desde el código: que
la agenda, al abrirse con `?view=day&date=…&professionalIds=…`, aplique de verdad el filtro y
no lo pise al inicializar desde `useAgendaProfessionalOrder` — es la primera stop condition de
este plan.

## Evidence chain

- Surface: el `DetailHeader` de `src/features/professionals/routes/ProfessionalDetailPage/index.tsx`, ruta `/app/professionals/:professionalId`
- Problem: la única acción de la ficha es `Button` → "Editar profesional", con la variante primaria (`default`, casi negra). La ficha ofrece como acción destacada la que menos se usa: el horario semanal y los servicios de una profesional se configuran una vez al darla de alta, mientras que "¿qué tiene hoy?" se pregunta todos los días. Desde la ficha no hay ningún camino a la agenda de esa persona: hay que volver al listado, ir a Agenda y filtrar de nuevo a mano.
- Design evidence:
  - `.agents/rules/ui-patterns.md` §"4. Ficha" describe el header como *"volver + avatar + nombre + señal + acción primaria"*, y cierra la sección con *"Cada cita del historial abre `AppointmentDetailDrawer`. Una ficha que no se puede tocar es un reporte, no una herramienta."* — la ficha está pensada como punto de partida de trabajo, no como pantalla de consulta.
  - Exemplar en el repo: `src/features/clients/routes/ClientDetailPage/index.tsx` líneas 119-137 pone como primaria la acción operativa sobre la persona (WhatsApp, `Button asChild` con un `<a>`) y degrada "Editar" a `variant="outline"`. La ficha de profesional usa la jerarquía inversa para el mismo tipo de pantalla.
  - `nuvia-frontend/DESIGN.md` §Overview: *"Nuvi's panel is an **operate** surface: a receptionist must read today's book, filter the team, and act"*.
  - El destino ya existe y ya es enlazable sin backend: `src/features/appointments/hooks/useAgendaFilters/index.ts` lee `view`, `date` y `professionalIds` (CSV) de la query string, acepta el legacy `professionalId`, y documenta el motivo — *"Day, view, filters and the appointment/block being composed live in the URL so a receptionist can share or reload the exact screen she is looking at."* La ruta es `AppRoutesEnum.AGENDA` → `/app` (`src/utils/resolveRoutePath/constants/index.ts`).
- Owner: `src/features/professionals/routes/ProfessionalDetailPage/index.tsx` (header), `src/features/professionals/constants/index.ts` (copy)
- Scope and affected surfaces: solo el header de la ficha del profesional. La agenda no se modifica: se la consume por su contrato de URL ya existente.
- Uncertainty: este cambio agrega un camino de navegación, no solo presentación. Requiere validar en el navegador que la agenda, al abrirse con `professionalIds` de una profesional que **no** atiende hoy, muestre un día vacío legible y no un estado roto.

## Design decision

Sumar "Ver en agenda" como acción primaria del header, apuntando al día de hoy filtrado por esta profesional, y degradar "Editar profesional" a `variant="outline"`.

Resuelve el problema de raíz porque la jerarquía del header hoy está invertida respecto de la frecuencia de uso real: pone en la variante más fuerte la tarea de configuración y no ofrece ninguna para la tarea diaria. Alinea la ficha del profesional con la de clienta, que ya resuelve la misma decisión de la misma forma (operar primero, editar en outline), en lugar de inventar una jerarquía propia.

El deep link no agrega estado nuevo ni lógica de disponibilidad: reusa el contrato de URL que `useAgendaFilters` ya expone y para el que ya existe el caso de uso documentado de compartir o recargar una pantalla exacta.

## Reuse

- `Button` de `design-system-eduno` con `asChild` y las variantes `default` / `outline` (`IButtonProps`)
- `Link` de `react-router-dom` para la navegación interna (`ProfessionalCard` ya lo usa para abrir la ficha), dentro de `Button asChild` — el patrón `asChild` está en `ClientDetailPage`, que lo usa con un `<a>` porque su destino es externo
- `resolveRoutePath` + `AppRoutesEnum.AGENDA` (`src/utils/resolveRoutePath/`, `src/utils/constants/routes.ts`)
- Contrato de query string de `src/features/appointments/hooks/useAgendaFilters/index.ts`: `view`, `date` (`yyyy-MM-dd`), `professionalIds` (CSV)
- `AgendaViewEnum` (`src/features/appointments/types`) para no escribir `'day'` a mano
- `useBusinessTimezone` (`src/hooks/useBusinessTimezone`) + Luxon para resolver el día del negocio
- Exemplar de jerarquía de acciones en un header de ficha: `src/features/clients/routes/ClientDetailPage/index.tsx` líneas 119-137

No hace falta ningún primitive nuevo.

## Changes

1. `src/features/professionals/constants/index.ts` **(editar)**
   - Change: agregar `detail.viewInAgenda: 'Ver en agenda'`.
   - Preserve: el copy centralizado y en español; nada inline en el JSX.
   - Verify: `rg "Ver en agenda" src` solo aparece en `constants/`.

2. `src/features/professionals/routes/ProfessionalDetailPage/utils/agendaLinkForProfessional/index.ts` **(nuevo)** + `index.test.ts` **(nuevo)**
   - Change: `agendaLinkForProfessional({ professionalId, timeZone }): string` — devuelve la ruta de `AppRoutesEnum.AGENDA` con `view=day`, `date` = hoy en la zona del negocio en formato `yyyy-MM-dd`, y `professionalIds` = el id. Construir la query con `URLSearchParams`, como hace `getProfessionalAppointments` en `src/features/professionals/services/useProfessionalAppointments/index.ts`.
   - Preserve: el día del negocio, no el del navegador (`nuvia-frontend/AGENTS.md` §Agenda). Usar `professionalIds` (plural, el parámetro vigente), no el legacy `professionalId`.
   - Verify: test que fija una fecha y una zona y compara el string completo. Nombres de `describe`/`it` en inglés.

3. `src/features/professionals/routes/ProfessionalDetailPage/index.tsx` **(editar)**
   - Change: en `actions` del `DetailHeader`, renderizar dos botones cuando hay `professional`, `branchProfessional` y `branch`: primero `<Button asChild><Link to={agendaLinkForProfessional(...)}>{detail.viewInAgenda}</Link></Button>`, y después `<Button variant="outline" onClick={() => setIsEditing(true)}>{PROFESSIONALS_COPY.edit}</Button>`. Acompañar el label con un icono de `design-system-eduno` — el mismo que la sidebar ya usa para Agenda (`ClipboardList`, ver `src/utils/constants/sidebar-config.tsx`), porque la regla pide un icono por concepto y el mismo en todas las pantallas.
   - Preserve: el `<>…</>` con los dos botones dentro del slot `actions`, que ya los envuelve en `flex shrink-0 flex-wrap items-center gap-2`; la condición actual de renderizado (sin assignment en la sucursal activa no hay acciones); el texto siempre visible junto al icono, nunca un botón solo de icono.
   - Verify: en 375px los dos botones envuelven sin desbordar; el link es un `<a>` real, así que abre en pestaña nueva con ctrl/cmd+click.

## Scope

- Inherit: el header de `/app/professionals/:professionalId`.
- Verify: `/app` (Agenda) al llegar con `?view=day&date=…&professionalIds=…` — confirmar que el filtro de profesional queda aplicado y visible en la barra de la agenda, y que el día pintado es el del negocio.
- Exclude:
  - No se agrega "Agendar cita" desde la ficha. `useAgendaFilters` soporta `panel=booking` con `slotProfessionalId`, pero abrir el panel de reserva exige igual elegir un slot, así que el enlace al día cubre la tarea con una decisión menos.
  - No se toca `ClientDetailPage` ni la agenda.
  - La reestructura en pestañas va en `professional-ficha-tabs.md`. Si se ejecutan los dos planes, este se aplica después: el header queda fuera de `Tabs` en los dos casos, así que no hay conflicto.

## Validation

- Product: la dueña abre la ficha de una profesional, toca "Ver en agenda" y cae en el día de hoy con la agenda ya filtrada por esa persona, sin volver al listado ni filtrar a mano.
- Interface: ficha de una profesional que atiende hoy, de una que no, y de una inactiva; con y sin assignment en la sucursal activa. Estados: ficha cargando (el header no debe mostrar acciones a medias) y error de carga de la ficha. Viewports 375px, 768px y 1280px, verificando el envoltorio de los dos botones y que "Editar profesional" se lea claramente como secundario. Interacción: click, ctrl/cmd+click y foco por teclado con anillo visible.
- System: confirmar que la jerarquía de acciones quedó igual que en `ClientDetailPage` (primaria operativa + editar en `outline`), que el link se arma con `resolveRoutePath` y no con un string `/app` a mano, y que el icono de agenda es el mismo que ya usa la sidebar.
- Repository: `cd nuvia-frontend && pnpm lint && pnpm build && pnpm test` → sin errores y con el test de `agendaLinkForProfessional` en verde.

## Stop conditions

- Stop si la agenda no aplica el filtro al llegar por URL (por ejemplo si el filtro de profesionales se inicializa desde el estado ordenado de `useAgendaProfessionalOrder` y pisa la query string): el enlace prometería un filtro que no ocurre, y eso es peor que no tener el botón.
- Stop si `AgendaViewEnum` no expone una vista de día, o si la agenda exige más parámetros que `view` + `date` para abrir un día concreto.
- Stop si aparece que la acción más pedida desde la ficha es agendar y no consultar: cambia cuál es la primaria y hay que revisar la decisión antes de implementarla.

## Design documentation

Después de aceptar y validar:

- `nuvia-frontend/.agents/rules/ui-patterns.md`, §"4. Ficha": fijar la jerarquía de acciones del header de una ficha — la primaria es la acción operativa sobre la persona (WhatsApp en la clienta, ver en agenda en el profesional) y editar siempre va en `variant="outline"`. Sin la regla escrita, las dos fichas vuelven a divergir en el próximo cambio.
- `nuvia-frontend/.agents/rules/ui-patterns.md`, §"Vocabulario compartido": agregar que los enlaces entre pantallas del panel viajan por el contrato de query string de la pantalla destino (`useAgendaFilters` para la agenda), nunca armando rutas a mano.
