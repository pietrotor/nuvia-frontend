import Cookies from 'js-cookie'

import { API_URL, COOKIE_NAME } from '@/config'

export interface IServerEvent {
  event: string
  data: string
}

interface ISubscribeOptions {
  onEvent: (event: IServerEvent) => void
  /** Fires on every successful (re)connection, including the first one. */
  onOpen?: () => void
}

const RETRY_BASE_MS = 1_000
const RETRY_CEILING_MS = 30_000
const UNAUTHORIZED = 401
const FORBIDDEN = 403

/** Full jitter, so a backend restart does not bring every open panel back at the same instant. */
const retryDelay = (attempt: number): number =>
  Math.random() * Math.min(RETRY_BASE_MS * 2 ** attempt, RETRY_CEILING_MS)

/**
 * Splits a chunk of an event stream into whole frames, keeping whatever is left for the next chunk. A
 * frame can be cut anywhere, so the tail cannot be parsed until more bytes arrive.
 */
const takeFrames = (buffer: string): { frames: string[]; rest: string } => {
  const parts = buffer.split('\n\n')

  return { frames: parts.slice(0, -1), rest: parts[parts.length - 1] ?? '' }
}

const parseFrame = (frame: string): IServerEvent | null => {
  let event = 'message'
  const data: string[] = []

  for (const line of frame.split('\n')) {
    // Comments keep the connection warm through proxies and carry nothing.
    if (line.startsWith(':')) continue
    if (line.startsWith('event:')) event = line.slice('event:'.length).trim()
    if (line.startsWith('data:')) data.push(line.slice('data:'.length).trim())
  }

  return data.length ? { event, data: data.join('\n') } : null
}

/**
 * Subscribes to the event stream of the panel and keeps it open, reconnecting on its own.
 *
 * Built on `fetch` instead of `EventSource` because the native API cannot send an `Authorization`
 * header — its only option is `withCredentials` — and this app authenticates with a bearer token. The
 * alternative would be putting the token in the query string, where it lands in access logs, browser
 * history and `Referer`. Owning the retry also lets an expired token be told apart from a dropped
 * network, which `EventSource` hides.
 *
 * @returns A function that closes the stream and stops retrying.
 */
export const subscribeToEvents = ({
  onEvent,
  onOpen
}: ISubscribeOptions): (() => void) => {
  const controller = new AbortController()
  let attempt = 0
  let stopped = false
  let retryTimer: number | undefined

  const scheduleRetry = () => {
    if (stopped) return

    retryTimer = window.setTimeout(() => void connect(), retryDelay(attempt))
    attempt += 1
  }

  const connect = async (): Promise<void> => {
    const token = Cookies.get(COOKIE_NAME)
    if (!token || stopped) return

    try {
      const response = await fetch(`${API_URL}/events`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'text/event-stream'
        },
        signal: controller.signal
      })

      // Retrying a rejected token would just loop until it is refreshed elsewhere.
      if (response.status === UNAUTHORIZED || response.status === FORBIDDEN) {
        return
      }
      if (!response.ok || !response.body) {
        scheduleRetry()
        return
      }

      attempt = 0
      onOpen?.()

      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
      let buffer = ''

      for (;;) {
        const { value, done } = await reader.read()
        if (done) break

        buffer += value
        const { frames, rest } = takeFrames(buffer)
        buffer = rest

        frames.forEach(frame => {
          const parsed = parseFrame(frame)
          if (parsed) onEvent(parsed)
        })
      }

      // The server closed a healthy stream, so come back on the normal schedule.
      scheduleRetry()
    } catch {
      // Aborting on unmount lands here too, and `stopped` keeps that from retrying.
      scheduleRetry()
    }
  }

  void connect()

  return () => {
    stopped = true
    if (retryTimer) window.clearTimeout(retryTimer)
    controller.abort()
  }
}
