export const MESSAGE_VALIDATION_ERRORS = {
  required: 'Este campo es obligatorio',
  invalidField: 'Revisá este valor',
  invalidEmail: 'Ingresá un email válido',
  invalidPassword:
    'Usá al menos 8 caracteres, con mayúscula, minúscula y número o símbolo',
  passwordMismatch: 'Las contraseñas no coinciden',
  samePassword: 'La nueva contraseña tiene que ser distinta de la actual',
  invalidIdentificacionNumber: 'Número de identificación no valido',
  invalidPhone: 'Revisá el número de teléfono e intentá de nuevo',
  invalidRange: 'La hora de fin tiene que ser después de la de inicio',
  invalidSlug: 'Solo minúsculas, números y guiones. Por ejemplo: mi-centro',
  invalidUrl: 'Pegá un enlace completo, que empiece con https://',
  numberRange: (min: number, max: number) =>
    `Poné un número entre ${min} y ${max}`,
  tooShort: (min: number) => `Usá al menos ${min} caracteres`,
  tooLong: (max: number) => `Máximo ${max} caracteres`
}

export const PASSWORD_REQUIREMENTS_COPY = {
  title: 'Tu contraseña necesita:',
  minimumLength: (min: number) => `${min} caracteres como mínimo`,
  uppercase: 'Una letra mayúscula',
  lowercase: 'Una letra minúscula',
  numberOrSymbol: 'Un número o símbolo',
  strength: 'Seguridad de la contraseña',
  strengthLevels: ['Sin evaluar', 'Muy débil', 'Débil', 'Buena', 'Segura'],
  match: 'Las contraseñas coinciden',
  mismatch: 'Las contraseñas todavía no coinciden'
} as const
