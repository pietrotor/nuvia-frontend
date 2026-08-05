const defaults = {
  SITE_NAME: 'Nuvi',
  API_URL: 'http://localhost:3000/api/v1',
  COOKIE_NAME: 'nuvi-access-token'
}

const variables = {
  development: {
    ...defaults,
    API_URL: (import.meta.env.VITE_API_URL as string) || defaults.API_URL
  },
  production: {
    ...defaults,
    API_URL: (import.meta.env.VITE_API_URL as string) || defaults.API_URL
  }
}

const getVariables = () =>
  import.meta.env.PROD ? variables.production : variables.development

export const { API_URL, COOKIE_NAME, SITE_NAME } = getVariables()

export const IS_PRODUCTION = import.meta.env.PROD
