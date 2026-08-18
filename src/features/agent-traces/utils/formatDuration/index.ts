/** Milliseconds are only readable while they are small; a slow turn reads better in seconds. */
export const formatDuration = (durationMs: number): string =>
  durationMs < 1000 ? `${durationMs} ms` : `${(durationMs / 1000).toFixed(1)} s`
