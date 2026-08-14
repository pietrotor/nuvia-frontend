---
description: Formularios con react-hook-form, validación y mensajes
activation: paths
paths:
  - "src/**/*.tsx"
---

# Formularios

`react-hook-form` para todo. Un formulario = un componente + un hook con su lógica en `hooks/use{Nombre}Form/index.ts`. El componente arma la UI, el hook maneja submit, estado y efectos.

```tsx
const { register, handleSubmit, formState: { errors } } = useForm<IServiceForm>({
  defaultValues: { name: '', durationMinutes: 60, price: '', requiresDeposit: false }
})
```

## Validación

Reglas declaradas en el `register`/`Controller`, con los mensajes desde `@/utils/validations`, no strings inline:

```tsx
// BIEN
{...register('phoneE164', {
  required: MESSAGE_VALIDATION_ERRORS.required,
  pattern: {
    value: PATTERNS.phoneE164,
    message: MESSAGE_VALIDATION_ERRORS.invalidPhone
  }
})}

// MAL — el mismo mensaje escrito distinto en cada form
{...register('phoneE164', { required: 'Este campo es obligatorio' })}
```

Si el mensaje que necesitás no está en el archivo de mensajes, agregalo ahí. Los mensajes son parte del producto: tono claro, español de Bolivia.

## Formularios de varios pasos

Para wizards (onboarding E1) usá `FormProvider` + un paso por archivo en `steps/`, y validá el paso actual
con `methods.trigger()` antes de avanzar. **Una sola implementación por formulario**.

## Componentes de formulario

Los inputs vienen del design system (`Input`, `Select`, `Checkbox`, `Textarea`, `Upload`, `DatePicker`). Nunca uses `<input>`, `<select>` o `<textarea>` crudos: pierden el theming, los estados de error y la accesibilidad. Ver [ui-styling.md](ui-styling.md).

Para componentes controlados del design system usá `Controller`, no `register` con `ref` manual.

## Dinero

La moneda es configuración del tenant (`BusinessConfig.currency`, `BOB` por defecto), así que **no escribas «Bs» a mano en ningún formulario**. La API devuelve los montos como `{ amount, currency, symbol }`, donde `amount` es un string decimal —nunca un float, que pierde centavos— y `symbol` es el que hay que mostrar. Para leerlos usá `formatMoney` de `@/utils/formatMoney`.

Al escribir también va como string decimal (`'150.00'`, hasta dos decimales), no como número: los endpoints lo validan con ese formato. No uses `parseFloat` sobre un valor ya formateado con separador de miles; mandá el valor crudo del input.

## Al enviar

Deshabilitá el submit mientras la mutación está en vuelo (`isPending`) para no duplicar citas, señas
verificadas o ventas de paquetes. Un doble click que confirma dos veces es un bug de negocio, no un
detalle de UX.
