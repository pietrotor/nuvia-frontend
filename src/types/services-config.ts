export interface IServiceConfig<T> {
  onSuccess?: (data: T) => void
  onError?: (error: unknown) => void
}
