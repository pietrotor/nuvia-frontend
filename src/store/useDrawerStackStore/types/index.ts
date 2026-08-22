export interface IDrawerStackStore {
  stack: string[]
  push: (id: string) => void
  remove: (id: string) => void
}
