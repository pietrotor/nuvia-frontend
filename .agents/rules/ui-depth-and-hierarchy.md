---
description: Profundidad, jerarquía y presupuesto de líneas — cómo no dejar una pantalla plana
activation: paths
paths:
  - "src/**/*.tsx"
---

# Profundidad y jerarquía

Complementa `ui-styling.md`. Esa regla evita el ruido (cajas adentro de cajas); esta evita lo
contrario, que es el otro modo de fallar: una pantalla que cumple todas las reglas, no tiene
ninguna caja de más, y aun así **sale plana** — todo del mismo tamaño, todo separado por una
línea gris, nada que el ojo encuentre primero.

Las dos fallan igual de feo. La diferencia es que la primera se ve enseguida y la segunda se
siente como "le falta algo".

## Presupuesto de líneas

Antes de escribir `border`, contá las líneas que ya hay en la pantalla y preguntate qué
información aporta la que estás por agregar. **Una línea visible por tarjeta es el techo.** Si
la respuesta es "separar", no es una línea: es espacio, un tono, o una sombra.

| En vez de… | Poné… | Por qué |
|---|---|---|
| `border border-border` en una tarjeta | `shadow-surface` | El hairline viaja adentro de la sombra: mismo borde, sin la dureza de una línea sólida ni el costo de layout. |
| Una línea por cada zona de la tarjeta | Espacio, un tono, o la única línea que se puede gastar (asentar el pie de acciones) | Separar es agrupar: el aire ya lo hace, y la línea que sobrevive es la que tiene trabajo. |
| `Button variant="outline"` adentro de una tarjeta | `variant="ghost"` | El borde del botón es la tercera línea de la tarjeta y no dice nada: el texto ya dice que es un botón. |
| Siete casilleros con `bg-muted` (una semana, una grilla de chips) | Peso y color, y **un** solo elemento pintado | Cinco rellenos grises gritan más fuerte que el nombre de la persona. Ver `WeekStrip`. |

Lo que sí es una línea legítima: divisorias entre ítems repetidos (`divide-y`), el borde de un
input, el separador de un header o footer de una **superficie grande** (`Sheet`, `Dialog`).

## Profundidad: dos pasos, y están en el config

La escala vive en [tailwind.config.js](../../tailwind.config.js) y está atada a `--foreground`,
así que sigue al tema:

- `shadow-surface` — una superficie que se dibuja sola (tarjeta, popover chico).
- `shadow-surface-raised` — la misma superficie cuando el puntero la levanta, con
  `hover:-translate-y-0.5`.

No uses `shadow-sm` / `md` / `lg` / `xl` de Tailwind: son grises fijos, no responden al tema y
apilan capas que en este panel no van. Sombra = algo que se levanta; borde = algo que divide.
No mezcles las dos estrategias en la misma pieza.

> **Nunca le pongas a un `boxShadow` del config el nombre de un color.** `shadow-card` matchea
> también `boxShadowColor: card`; Tailwind emite las dos declaraciones y gana la del color, así
> que la sombra sale blanca y la tarjeta queda sin borde ni profundidad **sin fallar el build**.
> Si tocás la escala, mirá el CSS compilado o una captura, no el nombre de la clase.

## Jerarquía: tres palancas, nunca una

Tamaño, **peso** y color. Con las tres, un solo `text-sm` sostiene tres niveles; con el tamaño
solo, `text-base` y `text-sm` uno al lado del otro se leen igual de importantes.

- **Un foco por vista y uno por fila.** Nombralo antes de escribir el JSX: si en una lista
  de equipo lo que importa es a qué hora atiende hoy, ese dato gana por peso y alineación,
  mientras el nombre se reconoce por el avatar y se sostiene sin competir con la operación.
- **Dos cosas del mismo tamaño y peso pelean.** Si el título y el dato son los dos
  `text-base font-semibold`, ninguno gana: subí uno o bajá el otro.
- **Una métrica es un par:** label `text-[11px] font-medium uppercase tracking-[0.08em]
  text-muted-foreground` arriba, valor `text-lg font-semibold tabular-nums` abajo. Dos métricas
  en la misma fila comparten label y valor, así se comparan de tarjeta en tarjeta.
- **Cuatro niveles de texto:** `text-foreground`, `text-muted-foreground`,
  `text-muted-foreground/70`, `/50`. Si solo usás dos, la jerarquía quedó chata.
- **Todo número que cambia lleva `tabular-nums`**, o la fila baila cuando pasa de 9 a 10.
- **Nada de redundancia:** si la semana ya muestra los días, la bajada no dice "atiende 6 días".
  Un dato repetido ocupa el lugar de uno que falta.

## Canvas, superficies y highlight

La página y las tarjetas **no** son el mismo blanco. El tema lo separa en dos tokens:

| Token | Clase | Qué pinta |
|---|---|---|
| `--canvas` | `bg-canvas` | El fondo de la página (`AdminLayout`, header mobile). |
| `--background` / `--card` | `bg-background` / `bg-card` | Inputs, dialogs, sheets, DataTable, Sidebar y tarjetas. |

Así las superficies se levantan solas sobre el canvas. No tiñas `--background` para
"dar color al panel": teñís inputs y dialogs. El canvas se setea en `ThemeProvider`
(`canvasColor`); los neutros (`muted`, `border`, …) se tiñen con `neutralColor` (solo el
tono, saturación baja).

`--highlight` / `bg-highlight` es un relleno suave para énfasis **sin** estado (notas
internas, cumpleaños). Nunca un botón, nunca un status — eso es `primary` o la escala
semántica. Usalo diluido (`bg-highlight/15`).

## Color: gris no es lo mismo que plano

Los neutros del panel se tiñen levemente hacia la marca (`neutralColor` del tema), así que
una pantalla no se siente fría. El color **saturado** entra por tres puertas, y solo tres:

1. **Estado, con la escala semántica.** `success` / `warning` / `info` / `destructive` cuando
   algo *significa* un estado (presencia hoy, un plantón, un error). Color **más** texto, nunca
   color solo.
2. **Identidad, con el tint de la persona.** En una pantalla de personas, cada una tiene un
   color suave y fijo (`getAvatarTint`, paleta de seis) en el fallback de su avatar y en el
   halo que lo ilumina. Es identidad, no estado: dice *quién*, no *qué pasa*. No pasa a los
   controles ni al texto.
3. **Highlight**, el relleno suave de arriba — énfasis sin estado.

**El color entra como luz, no como bloque.** Un rectángulo pintado arriba de cada tarjeta
convierte una grilla de seis personas en seis banners, y encima termina en un canto duro que
parte la superficie en dos. Un halo radial detrás del retrato da el mismo color y se apaga solo:
tiñe sin cortar nada. Si necesitás pintar un bloque de color, preguntate qué información lleva —
si no lleva ninguna, es un banner.

Fuera de esas dos puertas, el color es ruido. Y al revés: si una pantalla de gente quedó toda
gris, le falta la identidad — no es que "así es el sistema".

No todo con el mismo aire. Agrupá fuerte lo que se lee junto (`gap-1.5` entre nombre y
servicios) y dejá aire real entre grupos (`gap-4` entre identidad y el dato del día). Una
tarjeta con el mismo `gap` entre todo es una lista, no una tarjeta.

## Movimiento

Solo `transform` y `opacity`, y solo las propiedades nombradas
(`transition-[box-shadow,transform]`, nunca `transition-all`). 200 ms y `ease-out` para el
hover de una superficie. El resto sigue el presupuesto de `ui-patterns.md`.

## Antes de dar por terminada una pantalla

1. **Entrecerrá los ojos.** ¿Se ve la jerarquía sin leer una palabra? ¿Salta alguna línea?
2. **Contá los bordes.** ¿Cuántos aportan información? Los otros se van.
3. **Tapá el texto.** ¿La tarjeta sigue teniendo forma — zonas, un bloque tonal, una foto?
   Si tapada es un rectángulo blanco, está plana.
4. **Miralas de a seis.** Una tarjeta sola siempre se ve bien; el problema aparece cuando hay
   una grilla y todas pesan lo mismo.

Referencia viva: `features/professionals/components/ProfessionalRow` — una sola superficie
para todo el equipo, tint de identidad contenido en el avatar, datos del día alineados entre
filas y la semana resuelta con peso y un solo acento.
