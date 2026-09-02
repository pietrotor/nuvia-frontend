import { last } from 'lodash'
import { UIMatch, useMatches } from 'react-router-dom'

import { routerManager } from '@/routes'
import { HandleRoute } from '@/routes/types'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { useTradeVocabulary } from '@/hooks/useTradeVocabulary'

export type UseBreadcrumbsParams = {
  show?: boolean
}

export const useBreadcrumbs = () => {
  const matches = useMatches() as UIMatch<unknown, HandleRoute>[]
  const vocabulary = useTradeVocabulary()
  const titlesByRoute: Partial<Record<string, string>> = {
    [AppRoutesEnum.CLIENTS]: vocabulary.clientsNav,
    [AppRoutesEnum.SERVICES]: vocabulary.servicesNav,
    [AppRoutesEnum.PROFESSIONALS]: vocabulary.professionalsNav
  }

  const handleClick = (path: string) => {
    routerManager.to({
      path
    })
  }

  const breadCrumbs = matches
    .filter(match => Boolean(match.handle?.breadcrumb))
    .map((match, index) => {
      const { breadcrumb } = match.handle
      return {
        title:
          titlesByRoute[match.id] ??
          (typeof breadcrumb === 'string' ? breadcrumb : breadcrumb(match)),
        link: match.pathname,
        onClick: index !== 0 ? () => handleClick(match.pathname) : undefined
      }
    })

  const lastItem = last(breadCrumbs)

  return { breadCrumbs, lastItem }
}
