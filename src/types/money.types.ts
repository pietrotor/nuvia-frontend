export interface IMoney {
  // Decimal string: the API never sends money as a float.
  amount: string
  currency: string
  // Belongs to the tenant currency, so it is rendered and never hardcoded.
  symbol: string
}
