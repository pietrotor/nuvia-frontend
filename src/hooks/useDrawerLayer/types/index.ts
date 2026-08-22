export interface IUseDrawerLayerInput {
  id: string
  requestedOpen: boolean
}

export interface IUseDrawerLayerResult {
  open: boolean
  forceMount: boolean
}
