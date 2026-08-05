import Axios, { InternalAxiosRequestConfig } from 'axios'
import Cookies from 'js-cookie'

import { API_URL, COOKIE_NAME } from '@/config'

function authRequestInterceptor(
  config: InternalAxiosRequestConfig
): InternalAxiosRequestConfig {
  config.headers = config.headers || {}

  const token = Cookies.get(COOKIE_NAME)

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  config.headers.Accept = 'application/json'

  return config
}

function factory(baseURL: string) {
  const client = Axios.create({ baseURL })
  client.interceptors.request.use(authRequestInterceptor)
  return client
}

export const apiClient = factory(API_URL)
