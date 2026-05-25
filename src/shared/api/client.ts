import axios from 'axios'
import { BASE_URL } from './config'
import { authService } from '@shared/services'

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use(
  async (config) => {
    const token = await authService.token()

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    if (error.response?.status === 401) {
      authService.logout()
    }

    return Promise.reject(error)
  },
)
