export const DEPOSIT_QRS_QUERY_KEY = 'deposit-qrs'
export const DEPOSIT_QR_MAX_SIZE_BYTES = 10 * 1024 * 1024
export const DEPOSIT_QR_ACCEPT = 'image/png,image/jpeg,image/webp'
export const DEPOSIT_QR_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp'
])

export const DEPOSIT_QRS_COPY = {
  title: 'QR de señas',
  description: (branchName: string) =>
    `Cuentas que usamos para cobrar las señas de ${branchName}.`,
  add: 'Subir QR',
  showArchived: 'Mostrar archivados',
  loading: 'Cargando los QR de señas…',
  loadError: 'No pudimos cargar los QR de esta sucursal.',
  retry: 'Reintentar',
  emptyTitle: 'Todavía no hay un QR para esta sucursal',
  emptyDescription:
    'Subí el QR de la cuenta donde querés recibir las señas de las reservas.',
  emptyArchivedTitle: 'No hay QR archivados',
  defaultBadge: 'Predeterminado',
  archivedBadge: 'Archivado',
  view: 'Ver QR',
  makeDefault: 'Usar como predeterminado',
  defaultUpdated: 'Actualizamos el QR predeterminado.',
  archive: 'Archivar',
  archiveQuestion: (label: string) =>
    `¿Archivar «${label}»? Ya no se va a usar para cobrar señas nuevas.`,
  archiveConfirm: 'Sí, archivar',
  archived: 'Archivamos el QR.',
  restore: 'Restaurar',
  restored: 'Restauramos el QR.',
  uploadTitle: 'Subir QR de seña',
  uploadDescription:
    'Guardá una imagen clara del QR y un nombre para reconocer la cuenta.',
  accountLabel: 'Nombre de la cuenta',
  accountPlaceholder: 'Ej. BNB principal',
  accountHint: 'Este nombre solo lo ve el equipo.',
  fileLabel: 'Imagen del QR',
  chooseFile: 'Elegir imagen',
  changeFile: 'Cambiar imagen',
  fileHint: 'PNG, JPG o WEBP de hasta 10 MB.',
  fileRequired: 'Elegí la imagen del QR.',
  invalidFile: 'Subí una imagen PNG, JPG o WEBP de hasta 10 MB.',
  selectedFile: 'Imagen seleccionada',
  upload: 'Guardar QR',
  uploading: 'Guardando QR…',
  uploaded: 'Guardamos el QR de la sucursal.',
  close: 'Cerrar',
  imageAlt: (label: string) => `QR de seña ${label}`,
  imageLoading: 'Cargando la imagen del QR…',
  imageLoadError: 'No pudimos cargar esta imagen.',
  imageDialogTitle: (label: string) => `QR de ${label}`
}
