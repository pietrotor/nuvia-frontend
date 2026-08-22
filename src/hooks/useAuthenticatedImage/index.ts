import { useQuery, type QueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'

export const AUTHENTICATED_IMAGE_QUERY_KEY = 'authenticated-image'

const isDirectSrc = (url: string): boolean =>
  /^https?:\/\//i.test(url) || url.startsWith('blob:')

const toObjectUrl = async (url: string): Promise<string> => {
  const response = await apiClient.get(url.replace(/^\/api\/v1/, ''), {
    responseType: 'blob'
  })

  return URL.createObjectURL(response.data)
}

/**
 * Loads an image that needs the Bearer token into an object URL for `<img>` /
 * `AvatarImage`. Relative API paths like `/api/v1/professionals/:id/avatar?v=…` are
 * fetched with auth; anything already displayable is handed back untouched.
 *
 * Cached for the session and deliberately never collected: the object URL *is* the
 * identity of the src, so creating a new one for the same photo makes the picture reload.
 * That is what used to blink an avatar every time the agenda re-rendered — moving a day,
 * opening a drawer — since each mount started blank and fetched again. Freshness is not
 * the cache's problem here: the API versions the path per upload, so a new photo is a new
 * URL and a new entry.
 */
export const useAuthenticatedImage = (
  avatarUrl: string | null | undefined
): string | null => {
  return useAuthenticatedImageQuery(avatarUrl).src
}

export const useAuthenticatedImageQuery = (
  avatarUrl: string | null | undefined
) => {
  const isDirect = Boolean(avatarUrl && isDirectSrc(avatarUrl))

  const query = useQuery({
    queryKey: [AUTHENTICATED_IMAGE_QUERY_KEY, avatarUrl],
    queryFn: () => toObjectUrl(avatarUrl as string),
    enabled: Boolean(avatarUrl) && !isDirect,
    staleTime: Infinity,
    gcTime: Infinity
  })

  return {
    src: isDirect ? (avatarUrl ?? null) : (query.data ?? null),
    isLoading: !isDirect && query.isLoading,
    isError: !isDirect && query.isError,
    retry: query.refetch
  }
}

/**
 * Releases a picture nobody will ask for again — the photo someone just replaced — since
 * nothing else ever evicts these entries.
 */
export const forgetAuthenticatedImage = (
  queryClient: QueryClient,
  avatarUrl: string | null | undefined
): void => {
  if (!avatarUrl || isDirectSrc(avatarUrl)) return

  const queryKey = [AUTHENTICATED_IMAGE_QUERY_KEY, avatarUrl]
  const cached = queryClient.getQueryData<string>(queryKey)
  if (cached) URL.revokeObjectURL(cached)

  queryClient.removeQueries({ queryKey, exact: true })
}
