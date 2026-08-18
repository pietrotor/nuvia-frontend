# La ficha del profesional abre en lo que se consulta todos los días

Written against: `nuvia-frontend` @ `f198a8f` (working tree con modificaciones sin commitear — ver Uncertainty)

Status: **implementado**. `pnpm lint`, `pnpm build` y `pnpm test` en verde (18 archivos, 73 tests).
Falta la validación en navegador de la lista de Interface. Desviaciones respecto de lo
planificado, todas decididas al implementar:

- **Copy nuevo para el vacío de Resumen** (`detail.noUpcomingTitle` / `noUpcomingDescription`).
  El plan reusaba `historyEmpty*`, pero en Resumen solo se muestran las próximas: alguien con
  historial y sin citas por venir leía "Todavía no hay citas · acá vas a ver lo que viene y lo
  que ya pasó", que es falso. `CLIENTS_COPY.detail.noUpcoming*` ya resolvía lo mismo.
- **`detail.todayMeta` recibe `number | null`** y omite la carga mientras el historial carga o
  falla. Con la firma del plan la bajada decía "0 citas" antes de decir "3", y `useTeamDayLoad`
  ya documenta que un cero y un desconocido no son lo mismo.
- **La actividad va primera en el DOM**, no reordenada con `order-1`. Mover solo el orden
  visual dejaba el foco recorriendo la página en un orden que nadie ve.
- **Imports estrechos en los utils nuevos** (`@/features/appointments/types`, no el barrel de
  la feature): el barrel arrastra componentes y con ellos el CSS del design system, que hace
  fallar a vitest con `Unknown file extension ".css"`.
- **`max-w-2xl` en la pestaña Horarios**: a ancho completo el párrafo de horarios por servicio
  quedaba en una línea de medida ilegible.

## Evidence chain

- Surface: `src/features/professionals/routes/ProfessionalDetailPage/index.tsx`, ruta `/app/professionals/:professionalId` (`AppRoutesEnum.PROFESSIONAL_DETAIL` en `src/utils/constants/routes.ts`)
- Problem: la pantalla apila en una sola columna izquierda cuatro secciones de naturaleza distinta —el horario semanal (lectura), los servicios con precio (referencia), `ProfessionalServiceWindowsSection` (un **editor**: `Switch` + `WeeklyHoursField` + botón Guardar por servicio, precedido de un párrafo instructivo de tres líneas) y el resumen de contadores— todas pintadas con el mismo `DetailSection` (título `text-xs` mayúsculas apagado, aire, sin caja). Nada distingue lo que se mira de lo que se cambia. En mobile, donde la columna izquierda se apila arriba de la derecha, hay que pasar siete filas de horario, seis de precios y el editor completo antes de llegar a "Próximas citas", que es la razón por la que se abre la ficha.
- Design evidence:
  - `.agents/rules/ui-patterns.md` §"4. Ficha" define la anatomía como *"pantalla de lectura sobre una persona"* con la columna izquierda para *"cómo contactarla, sus datos fijos, su resumen"*. Un formulario por sección con su propio submit es la anatomía **#3** (*"Formulario largo en página… sirve para detalle de sucursal y configuración del negocio"*), no la #4.
  - `.agents/rules/ui-depth-and-hierarchy.md` §"Jerarquía": *"Nada de redundancia: si la semana ya muestra los días, la bajada no dice 'atiende 6 días'. Un dato repetido ocupa el lugar de uno que falta."* Hoy el header pasa `PROFESSIONALS_COPY.detail.summary(offeredServices.length, openDays)` → `"6 servicios · atiende 6 días por semana"`, mientras `WeeklySchedule` pinta esos mismos días y el `count` de `DetailSection` ya dice cuántos servicios hay.
  - Colisión de copy en la misma vista: `PROFESSIONALS_COPY.detail.record` = `'Su historial'` (los contadores) y `APPOINTMENT_HISTORY_COPY.past` = `'Historial'` (la lista de citas pasadas), ambos renderizados como título de `DetailSection`.
  - `nuvia-frontend/AGENTS.md` §"Decisiones fijas": *"El panel es **mobile-first**: la dueña lo usa desde el celular."*
  - Exemplar en el repo: `src/features/clients/routes/ClientDetailPage/index.tsx` resuelve la misma anatomía con `Tabs` sincronizadas a la URL y una pestaña Resumen que conserva el grid de dos columnas (`ClientSummarySection`).
  - Captura de la pantalla renderizada aportada por el usuario: confirma que el párrafo de "Horarios por servicio" es el bloque de texto más grande de la columna izquierda y que "HISTORIAL" está visible al mismo tiempo que la columna que contiene "Su historial".
- Owner: `src/features/professionals/routes/ProfessionalDetailPage/` (página, Skeleton), `src/features/professionals/constants/index.ts` (copy)
- Scope and affected surfaces: solo la ruta `/app/professionals/:professionalId`. `ProfessionalCard` y `ProfessionalsPage` se tocan únicamente por el traslado de claves de copy. `useTeamDayLoad` y `src/features/appointments/constants/index.ts` se tocan por la consolidación de `OCCUPIED_STATUSES`.
- Uncertainty: el working tree tiene modificaciones sin commitear en `.agents/rules/ui-patterns.md`, `DESIGN.md`, `AppointmentActivitySection`, `AppointmentHistorySummary` y `appointments/constants`. Todas las citas de este plan se tomaron del **working tree**, no de `f198a8f`. Reverificar esos archivos antes de editar.

## Design decision

Partir la ficha en cuatro pestañas sincronizadas a la URL —**Resumen**, **Citas**, **Servicios**, **Horarios**— con Resumen por defecto, y sacar la configuración del camino por defecto.

Resuelve el problema de raíz porque la pantalla hoy carga dos trabajos incompatibles (leer el estado de una persona y configurarle el horario por servicio) en un único plano visual sin jerarquía. Separarlos por pestaña le devuelve a cada uno su superficie: Resumen queda corto y operativo (¿cuándo trabaja?, ¿cómo viene?, ¿qué sigue?), Horarios se vuelve la casa de la configuración, y el editor deja de competir con el nombre de la persona por el espacio de arriba.

No inventa una anatomía nueva: adopta la que la ficha hermana (`ClientDetailPage`) ya usa para la misma anatomía #4, con el mismo `?tab=`, el mismo envoltorio de scroll horizontal de la barra y el mismo `SkeletonTabsList`.

Además corrige, dentro del mismo cambio, las dos redundancias que la reestructura deja al descubierto: la bajada del header pasa a decir el turno de hoy y su carga (el único dato operativo que ninguna sección repite), y el bloque de contadores deja de llamarse "Su historial".

## Reuse

- `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` de `design-system-eduno` (Radix; sin variantes propias)
- `DetailHeader` (`src/components/DetailHeader/index.tsx`) — props `backLabel`, `onBack`, `title`, `meta`, `avatar`, `badges`, `actions`
- `DetailSection` (`src/components/DetailSection/index.tsx`) — props `title`, `count`, `action`
- `WeeklySchedule` + `WeeklyScheduleSkeleton` (`src/components/WeeklySchedule/`)
- `AppointmentActivitySection`, `AppointmentHistorySummary` (`src/features/appointments/components/`)
- `splitAppointmentHistory`, `summarizeAppointmentHistory` (`src/features/appointments/utils/`)
- `SkeletonTabsList` (`src/components/skeletons/index.tsx`) — prop `widths: string[]`
- `ProfessionalServiceWindowsSection`, `ProfessionalAvatar`, `ProfessionalFormDrawer` (`src/features/professionals/components/`) — se reubican sin modificarse
- `toBusinessWeekday` (`src/utils/toBusinessWeekday/index.ts`) → `TWeekday` del día del negocio
- Exemplar de tabs + URL: `src/features/clients/routes/ClientDetailPage/index.tsx` junto a `constants/index.ts`, `types/index.ts` y `utils/isClientDetailTab/index.ts` de esa misma carpeta
- Exemplar del grid de Resumen: `src/features/clients/routes/ClientDetailPage/components/ClientSummarySection/index.tsx`

No hace falta ningún primitive nuevo.

## Changes

1. `src/features/professionals/routes/ProfessionalDetailPage/constants/index.ts` **(nuevo)**
   - Change: exportar `export const PROFESSIONAL_DETAIL_TABS = ['summary', 'appointments', 'services', 'schedule'] as const`. Copiar la forma de `src/features/clients/routes/ClientDetailPage/constants/index.ts`.
   - Preserve: `'summary'` primero — es el default y el valor que se borra de la query string.
   - Verify: el archivo no contiene copy en español; los labels viven en `PROFESSIONALS_COPY`.

2. `src/features/professionals/routes/ProfessionalDetailPage/types/index.ts` **(nuevo)**
   - Change: `export type TProfessionalDetailTab = (typeof PROFESSIONAL_DETAIL_TABS)[number]`, importando desde `../constants`.
   - Preserve: sin JSDoc sobre el tipo (lo prohíbe `.agents/rules/domain-vocabulary.md` §Comentarios).
   - Verify: `pnpm build` resuelve el tipo.

3. `src/features/professionals/routes/ProfessionalDetailPage/utils/isProfessionalDetailTab/index.ts` **(nuevo)**
   - Change: type guard `(value: string | null): value is TProfessionalDetailTab => PROFESSIONAL_DETAIL_TABS.some(tab => tab === value)`, calcado de `utils/isClientDetailTab/index.ts`.
   - Preserve: acepta `null` para que el guard cubra el caso "sin `?tab=`".
   - Verify: `?tab=cualquiera` cae a Resumen sin romper.

4. `src/features/appointments/constants/index.ts` **(editar)**
   - Change: agregar `OCCUPIED_STATUSES` (los tres estados que ocupan una hora: `PENDING_DEPOSIT`, `CONFIRMED`, `ATTENDED`), moviéndolo desde `src/features/professionals/hooks/useTeamDayLoad/constants/index.ts` junto con su comentario existente. Es el archivo donde ya viven `RELEASED_SLOT_STATUSES` y el resto del vocabulario de estados.
   - Preserve: el array y el comentario tal como están; esto es un traslado, no una redefinición.
   - Verify: `rg "OCCUPIED_STATUSES" src` muestra una sola definición.

5. `src/features/professionals/hooks/useTeamDayLoad/constants/index.ts` y `.../useTeamDayLoad/index.ts` **(editar)**
   - Change: borrar `OCCUPIED_STATUSES` del archivo de constantes (queda solo `FRESH_FOR_MS`) e importarlo en el hook desde `@/features/appointments`.
   - Preserve: el comportamiento del hook y `FRESH_FOR_MS` sin cambios.
   - Verify: la grilla de `/app/professionals` sigue mostrando el número de "Citas" del día por profesional.

6. `src/features/appointments/utils/countOccupiedOnDay/index.ts` **(nuevo)** + `index.test.ts` **(nuevo)**
   - Change: `countOccupiedOnDay(appointments: IAppointment[], timeZone: string, day: DateTime): number` — cuenta las citas cuyo `startsAt`, leído en `timeZone`, cae en `day` y cuyo `status` está en `OCCUPIED_STATUSES`. Usar Luxon (`DateTime.fromISO(startsAt, { zone: timeZone }).hasSame(day, 'day')`), como el resto de la feature.
   - Preserve: la zona del negocio, nunca la del navegador (`nuvia-frontend/AGENTS.md` §Agenda).
   - Verify: test con una cita de hoy confirmada, una cancelada de hoy y una confirmada de mañana → `1`. Nombres de `describe`/`it` en inglés.

7. `src/features/professionals/constants/index.ts` **(editar)**
   - Change:
     - Agregar `tabs: { summary: 'Resumen', appointments: 'Citas', services: 'Servicios', schedule: 'Horarios' }`. **"Citas"**, no "Reservas": el glosario de `.agents/rules/domain-vocabulary.md` fija Cita → `Appointment`, y `APPOINTMENT_HISTORY_COPY.upcoming` ya dice "Próximas citas".
     - Promover las claves de hoy desde `card` a la raíz del objeto: `today: { label: 'Hoy', shift: (start, end) => \`${start} – ${end}\`, closed: 'No atiende', load: 'Citas', worksToday: 'Atiende hoy' }`, y borrar `card.today`, `card.todayShift`, `card.todayClosed`, `card.todayLoad`, `card.worksToday`. Ahora las consumen dos superficies (la tarjeta y la ficha), así que duplicar los strings sería la alternativa peor.
     - Agregar `detail.todayMeta: (shift: string, appointments: number) => …` que arme `Hoy 09:00 – 18:00 · 3 citas` (singular "1 cita"), y `detail.todayClosedMeta: 'Hoy no atiende'`.
     - Borrar `detail.summary(services, days)`: es exactamente el dato repetido que prohíbe la regla de jerarquía.
     - Renombrar `detail.record` de `'Su historial'` a `'Balance de citas'`. Dice lo que el bloque es (un recuento) y deja de colisionar con el "Historial" de la lista de citas pasadas.
     - Agregar `detail.week: 'Semana'` para el título de la sección del horario semanal en Resumen, y conservar `detail.schedule` (`'Horario en la sucursal'`) para la pestaña Horarios.
   - Preserve: todo el resto del catálogo; el copy sigue centralizado y en español de Bolivia.
   - Verify: `rg "detail.summary|card.today|Su historial" src` no devuelve nada.

8. `src/features/professionals/components/ProfessionalCard/index.tsx` **(editar)**
   - Change: apuntar las cinco referencias de copy a las claves nuevas (`PROFESSIONALS_COPY.today.label`, `.shift`, `.closed`, `.load`, `.worksToday`).
   - Preserve: el diseño de la tarjeta intacto — halo de identidad, punto `success` de presencia, el par de métricas, `WeekStrip`, el pie de acciones con su única línea. Este cambio es solo de nombres de clave.
   - Verify: `/app/professionals` se ve idéntica antes y después.

9. `src/features/professionals/routes/ProfessionalDetailPage/components/ProfessionalSummarySection/index.tsx` **(nuevo)** + `types/index.ts`
   - Change: la pestaña Resumen. Grid `grid gap-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,44rem)] lg:gap-12`, igual que `ClientSummarySection`, con **dos** diferencias deliberadas:
     - La columna de actividad va primera en el DOM y se reordena en `lg`: identidad `order-2 lg:order-1`, actividad `order-1 lg:order-2`. En el celular lo primero que aparece es lo que sigue, no el horario. El panel es mobile-first.
     - La columna de identidad lleva solo dos secciones: `DetailSection title={detail.week}` con `WeeklySchedule` (o el texto `detail.noAssignment` si no hay assignment en la sucursal activa, o `WeeklyScheduleSkeleton` mientras carga el equipo), y `DetailSection title={detail.record}` con `AppointmentHistorySummary`, renderizada solo cuando `isLoading` o cuando `attended + noShow + cancelled > 0` — con todo en cero, tres ceros dicen menos que ninguna sección.
     - La columna de actividad recibe **solo** `splitAppointmentHistory(appointments, timeZone).upcoming`, como hace `ClientSummarySection`: el historial completo es el trabajo de la pestaña Citas.
   - Preserve: cero cajas nuevas (`.agents/rules/ui-patterns.md`: *"Cero cajas nuevas"* en una ficha); ninguna sección repite el nombre de la persona; cada fila de cita sigue abriendo `AppointmentDetailDrawer` vía `onSelect`.
   - Verify: en viewport de 375px la primera sección visible bajo la barra de pestañas es "Próximas citas"; en `lg` la semana queda a la izquierda.

10. `src/features/professionals/routes/ProfessionalDetailPage/components/ProfessionalServicesSection/index.tsx` **(nuevo)** + `types/index.ts`
    - Change: mover tal cual la lista de servicios que hoy vive inline en la página (`DetailSection` con `count`, `ul` con `divide-y divide-border`, nombre truncado a la izquierda, `durationMinutes` en `text-muted-foreground` y `formatMoney(service.price)` en `font-medium`, ambos `tabular-nums`), más el estado de carga con `ProfessionalServicesSkeleton` y el vacío con `detail.noServices`.
    - Preserve: el markup exacto de las filas y `formatMoney` — nunca un símbolo de moneda hardcodeado (`CLAUDE.md`, `.agents/rules/domain-vocabulary.md`).
    - Verify: la pestaña Servicios se ve igual que la sección que reemplaza, con más ancho disponible.

11. `src/features/professionals/routes/ProfessionalDetailPage/components/ProfessionalScheduleSection/index.tsx` **(nuevo)** + `types/index.ts`
    - Change: la pestaña Horarios. `DetailSection title={detail.schedule}` con `WeeklySchedule` arriba, y debajo `ProfessionalServiceWindowsSection` sin modificar (recibe `branchId`, `professionalId`, `baselineHours`). Separar las dos con `gap-8`, no con una línea.
    - Preserve: `ProfessionalServiceWindowsSection` intacto, incluido su párrafo explicativo — acá el párrafo está en su lugar, porque la pestaña existe para configurar.
    - Verify: activar un horario personalizado, guardarlo y ver el toast de éxito sigue funcionando desde esta pestaña.

12. `src/features/professionals/routes/ProfessionalDetailPage/index.tsx` **(editar — reescritura del cuerpo)**
    - Change:
      - Leer `?tab=` con `useSearchParams` y validar con `isProfessionalDetailTab`, cayendo a `'summary'`. Al cambiar de pestaña, `setSearchParams(next, { replace: true })` y **borrar** el parámetro cuando el valor es `'summary'`. Calcar el handler de `ClientDetailPage` líneas 159-170.
      - Envolver el cuerpo en `<Tabs value={activeTab} onValueChange={…} className="flex flex-col gap-6">` con la barra dentro de `<div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">`, para que en el celular la barra scrollee sin romper el padding de la página.
      - `TabsTrigger` de Citas con el contador `counts.total` cuando es `> 0`, y el de Servicios con `offeredServices.length`, usando el mismo chip que `ClientDetailPage` (`ml-1.5 rounded-full bg-muted px-1.5 py-0.5 text-xs tabular-nums text-muted-foreground`).
      - Calcular `today = toBusinessWeekday(timeZone)`, `todayShift = professional.isActive ? branchProfessional?.weeklyHours[today] : null` y `appointmentsToday = countOccupiedOnDay(appointments, timeZone, DateTime.now().setZone(timeZone))`, y pasar al `meta` del `DetailHeader` `detail.todayMeta(...)` o `detail.todayClosedMeta`. Igual que en la tarjeta, alguien inactivo no tiene "hoy": el turno se leería como una promesa que la agenda no va a cumplir.
      - `TabsContent` por pestaña: Resumen → `ProfessionalSummarySection`; Citas → `AppointmentActivitySection` con la lista completa (`perspective="professional"`, `emptyTitle`/`emptyDescription` actuales); Servicios → `ProfessionalServicesSection`; Horarios → `ProfessionalScheduleSection`.
      - Mantener el `Alert` de `historyLoadError` con su botón de reintento en las pestañas que dependen de `historyQuery` (Resumen y Citas), como hace `ClientDetailPage` con su `historyError`.
    - Preserve: el `DetailHeader` fuera de la rama de carga; el `Alert` de `detailLoadError` con reintento; `StatusBadge`; el `AppointmentDetailDrawer` y el `ProfessionalFormDrawer` montados al final, fuera de las pestañas, para que se puedan abrir desde cualquiera; el shell `flex flex-col gap-6 p-4 md:p-0`.
    - Verify: recargar `/app/professionals/:id?tab=schedule` abre Horarios; el botón atrás del navegador no queda atrapado (por `replace: true`); Resumen no deja `?tab=summary` en la URL.

13. `src/features/professionals/routes/ProfessionalDetailPage/Skeleton.tsx` **(editar)**
    - Change: `ProfessionalDetailSkeleton` pasa a ser barra de pestañas + el esqueleto de lo que abre Resumen, siguiendo `src/features/clients/routes/ClientDetailPage/Skeleton.tsx`: `div.flex.flex-col.gap-6` con el envoltorio de scroll y `<SkeletonTabsList widths={['w-20', 'w-16', 'w-24', 'w-20']} />`, y debajo `AppointmentActivitySectionSkeleton` (lo primero que se ve en mobile) más `WeeklyScheduleSkeleton` en la columna de identidad, respetando el mismo grid y el mismo `order`.
    - Preserve: el export de `ProfessionalServicesSkeleton`, que ahora consume `ProfessionalServicesSection`.
    - Verify: al recargar la ficha no aparece una fila nueva ni salta el layout cuando montan las pestañas reales.

## Scope

- Inherit: la ruta `/app/professionals/:professionalId` en sus cuatro pestañas y sus estados de carga, error y vacío.
- Verify: `/app/professionals` (por el traslado de claves de copy en `ProfessionalCard` y `OCCUPIED_STATUSES` en `useTeamDayLoad`), y cualquier enlace entrante a la ficha — `ProfessionalCard` la abre con `resolveRoutePath(AppRoutesEnum.PROFESSIONAL_DETAIL, …)` sin query string, así que cae en Resumen.
- Exclude:
  - `ClientDetailPage` no se toca. Dos divergencias quedan registradas y fuera de alcance: su pestaña de citas se llama `'Reservas'` cuando el glosario fija "Cita", y su Resumen todavía apila identidad arriba de actividad en mobile.
  - `ProfessionalServiceWindowsSection`, `AppointmentActivitySection` y `AppointmentHistorySummary` no cambian por dentro; solo cambian de lugar o de contenedor.
  - No se agrega ninguna acción nueva al header: eso va en `professional-ficha-agenda-action.md`.

## Validation

- Product: la dueña abre la ficha de una profesional desde el celular y ve, sin scrollear, qué turno tiene hoy y cuál es la próxima cita; para cambiarle el horario de un servicio entra a Horarios; el editor no aparece nunca en el camino de solo consultar.
- Interface: ruta `/app/professionals/:professionalId` con `?tab=` ausente, `summary`, `appointments`, `services`, `schedule` y un valor inválido. Estados: cargando la ficha, error de ficha, error de historial, sin servicios asignados, sin assignment en la sucursal activa, profesional inactiva, historial vacío, y con historial cerrado. Extremos de contenido: nombre largo que truncar en el header, un servicio con nombre largo, diez servicios, y una semana con los siete días cerrados. Viewports: 375px, 768px y 1280px — en 375px verificar que la barra de pestañas scrollea en horizontal y que la página no lo hace.
- System: confirmar que no se agregó ningún `Card`, `border` ni sombra nueva (una superficie por vista sigue valiendo), que las pestañas son las de `design-system-eduno` y no un `ToggleGroup` ni un tablist a mano, que `PROFESSIONAL_DETAIL_TABS` sigue la forma de `CLIENT_DETAIL_TABS` en lugar de inventar otra, y que no quedó una segunda definición de `OCCUPIED_STATUSES` ni copy en español fuera de `constants/`.
- Repository: `cd nuvia-frontend && pnpm lint && pnpm build && pnpm test` → sin errores, sin nuevos warnings de ESLint y con el test de `countOccupiedOnDay` en verde.

## Stop conditions

- Stop si `ProfessionalServiceWindowsSection` resulta depender de estar montada junto a la lista de servicios (estado compartido, contexto o una query que hoy se dispara desde la página): el traslado a la pestaña Horarios dejaría de ser un movimiento y pasaría a ser un refactor de datos.
- Stop si `GET /professionals/:id/appointments` no devuelve las citas de hoy (hoy se llama sin `onlyUpcoming`, así que debería): sin ellas no se puede calcular la carga del día en el cliente y habría que decidir entre reusar `useTeamDayLoad` o pedir un parámetro nuevo a la API.
- Stop si al mover las claves `card.today*` aparece un tercer consumidor además de `ProfessionalCard`: cambia la propiedad del copy y hay que replantear dónde viven.
- Stop si `.agents/rules/ui-patterns.md` fue editado en el working tree de forma que prohíba explícitamente las pestañas en una ficha: en ese caso primero se ajusta la regla, y después la pantalla.

## Design documentation

Después de aceptar y validar:

- `nuvia-frontend/.agents/rules/ui-patterns.md`, §"4. Ficha": documentar que una ficha puede partirse en pestañas sincronizadas a la URL (`?tab=`, el default no se escribe en la query string) cuando carga más de un trabajo, que la primera pestaña es siempre la de lectura operativa y conserva el grid `19rem | 44rem`, y que los editores de configuración van en su propia pestaña porque la anatomía #4 es de lectura. Nombrar `ProfessionalDetailPage` y `ClientDetailPage` como las dos referencias. Sin esto, la regla queda contradiciendo a las dos fichas del panel y el próximo agente "arregla" la pantalla volviéndola atrás.
- `nuvia-frontend/.agents/rules/ui-patterns.md`, misma sección: agregar que en mobile la columna de actividad va primera, porque lo que sigue vence al dato fijo.
- `nuvia-frontend/DESIGN.md`, §"Layout": una línea sobre la barra de pestañas en mobile (`-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0`) como el patrón único para que la barra scrollee sin arrastrar la página.
