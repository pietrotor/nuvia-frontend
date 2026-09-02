import { BusinessCategoryEnum, type ICategoryLexicon } from '@/features/business-config/types'
import { useCurrentTenant } from '@/features/tenants'
import { capitalize } from '@/utils/capitalize'

export const DEFAULT_CATEGORY_LEXICON: ICategoryLexicon = {
  client: 'cliente',
  clientPlural: 'clientes',
  professional: 'profesional',
  professionalPlural: 'profesionales',
  service: 'servicio',
  servicePlural: 'servicios',
  session: 'sesión',
  sessionPlural: 'sesiones'
}

const LEXICON_BY_CATEGORY: Record<BusinessCategoryEnum, ICategoryLexicon> = {
  [BusinessCategoryEnum.DEFAULT]: DEFAULT_CATEGORY_LEXICON,
  [BusinessCategoryEnum.ESTHETICS]: {
    client: 'clienta',
    clientPlural: 'clientas',
    professional: 'profesional',
    professionalPlural: 'profesionales',
    service: 'tratamiento',
    servicePlural: 'tratamientos',
    session: 'sesión',
    sessionPlural: 'sesiones'
  },
  [BusinessCategoryEnum.SPA]: {
    client: 'clienta',
    clientPlural: 'clientas',
    professional: 'terapeuta',
    professionalPlural: 'terapeutas',
    service: 'servicio',
    servicePlural: 'servicios',
    session: 'sesión',
    sessionPlural: 'sesiones'
  },
  [BusinessCategoryEnum.BEAUTY]: {
    client: 'clienta',
    clientPlural: 'clientas',
    professional: 'estilista',
    professionalPlural: 'estilistas',
    service: 'servicio',
    servicePlural: 'servicios',
    session: 'sesión',
    sessionPlural: 'sesiones'
  },
  [BusinessCategoryEnum.MEDICAL]: {
    client: 'paciente',
    clientPlural: 'pacientes',
    professional: 'médico',
    professionalPlural: 'médicos',
    service: 'consulta',
    servicePlural: 'consultas',
    session: 'sesión',
    sessionPlural: 'sesiones'
  }
}

export const resolveCategoryLexicon = (
  category?: BusinessCategoryEnum,
  lexicon?: ICategoryLexicon
): ICategoryLexicon => {
  if (lexicon?.clientPlural) return lexicon
  if (category && LEXICON_BY_CATEGORY[category]) {
    return LEXICON_BY_CATEGORY[category]
  }
  return LEXICON_BY_CATEGORY[BusinessCategoryEnum.ESTHETICS]
}

export const useTradeVocabulary = () => {
  const { data: tenant } = useCurrentTenant()
  const lexicon = resolveCategoryLexicon(
    tenant?.businessCategory,
    tenant?.lexicon
  )

  return {
    lexicon,
    clientsNav: capitalize(lexicon.clientPlural),
    professionalsNav: capitalize(lexicon.professionalPlural),
    servicesNav: capitalize(lexicon.servicePlural)
  }
}
