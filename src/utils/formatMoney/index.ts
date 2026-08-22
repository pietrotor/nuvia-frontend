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
  const { symbol: unit, value } = formatMoneyParts({ amount, symbol })

  return `${unit} ${value}`
}

/**
 * The same number split in two, for the places that want the amount to lead and the
 * currency to recede instead of both competing at the same weight.
 */
export const formatMoneyParts = ({
  amount,
  symbol
}: IFormatMoneyInput): { symbol: string; value: string } => {
  const numeric = Number(amount)

  if (Number.isNaN(numeric)) return { symbol, value: amount }

  return {
    symbol,
    value: Number.isInteger(numeric) ? `${numeric}` : numeric.toFixed(2)
  }
}
