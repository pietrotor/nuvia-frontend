import { Drawer } from 'design-system-eduno'

import { useDrawerLayer } from '@/hooks/useDrawerLayer'

import type { IStackedDrawerProps } from './types'

/**
 * Product wrapper around the design-system Drawer: only the top layer paints an overlay.
 * Buried layers stay mounted (`forceMount`) so form state is not thrown away.
 */
export const StackedDrawer = ({
  layerId,
  open: requestedOpen,
  onOpenChange,
  ...drawerProps
}: IStackedDrawerProps) => {
  const layer = useDrawerLayer({ id: layerId, requestedOpen })

  return (
    <Drawer
      {...drawerProps}
      open={layer.open}
      forceMount={layer.forceMount}
      onOpenChange={nextOpen => {
        if (layer.open) onOpenChange(nextOpen)
      }}
    />
  )
}
