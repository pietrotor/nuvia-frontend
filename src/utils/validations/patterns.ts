export const PATTERNS = {
  isEmail: /^\S+@\S+$/i,
  // E.164, the shape WhatsApp uses: a plus, a country code that cannot start with zero,
  // and up to fifteen digits in total.
  phoneE164: /^\+[1-9]\d{7,14}$/,
  // Same shape, for fields the business may legitimately leave blank.
  optionalPhoneE164: /^$|^\+[1-9]\d{7,14}$/,
  // Lowercase words joined by single hyphens, the shape of a public booking link.
  slug: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  // Only checks the shape of a pasted link, for fields the API stores as a plain URL.
  optionalHttpUrl: /^$|^https?:\/\/\S+$/,
  // Decimal money as the API accepts it: no thousands separator and at most two decimals.
  decimalMoney: /^\d{1,10}(?:\.\d{1,2})?$/,
  optionalDecimalMoney: /^$|^\d{1,10}(?:\.\d{1,2})?$/,
  hasUpperCase: /[A-Z]/,
  hasLowerCase: /[a-z]/,
  hasNumber: /\d/,
  hasSpecialCharacter: /[^A-Za-z0-9\s]/,
  breakLinesAndPoints: /[.\n]/,
  password:
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*(?:\d|[^A-Za-z0-9\s]))[^\r\n]+$/
}

export const PASSWORD_MIN_LENGTH = 8
export const PASSWORD_MAX_LENGTH = 72

export const getPasswordRequirements = (password: string) => [
  password.length >= PASSWORD_MIN_LENGTH,
  PATTERNS.hasUpperCase.test(password),
  PATTERNS.hasLowerCase.test(password),
  PATTERNS.hasNumber.test(password) ||
    PATTERNS.hasSpecialCharacter.test(password)
]
