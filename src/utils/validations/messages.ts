export const MESSAGE_VALIDATION_ERRORS = {
  required: 'Campo requerido',
  invalidField: 'invalido',
  invalidEmail: 'Debe ser un email valido',
  invalidPassword: 'Debe tener al menos 1 caracter mayuscula, 1 ',
  invalidIdentificacionNumber: 'Número de identificación no valido',
  invalidPhone: 'Poné el número con código de país, así: +59171234567',
  invalidRange: 'La hora de fin tiene que ser después de la de inicio',
  invalidSlug: 'Solo minúsculas, números y guiones. Por ejemplo: mi-centro',
  invalidUrl: 'Pegá un enlace completo, que empiece con https://',
  numberRange: (min: number, max: number) =>
    `Poné un número entre ${min} y ${max}`,
  tooLong: (max: number) => `Máximo ${max} caracteres`
}
