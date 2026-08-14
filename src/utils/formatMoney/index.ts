interface IFormatMoneyInput {
  amount: string
  symbol: string
}

/**
 * Renders money the way the API sends it: the symbol belongs to the tenant currency and
 * is never hardcoded. Trailing `.00` is dropped because prices in the panel are read at
 * a glance, not audited.
 */
export const formatMoney = ({ amount, symbol }: IFormatMoneyInput): string => {
  const numeric = Number(amount)

  if (Number.isNaN(numeric)) return `${symbol} ${amount}`

  const formatted = Number.isInteger(numeric)
    ? `${numeric}`
    : numeric.toFixed(2)

  return `${symbol} ${formatted}`
}
