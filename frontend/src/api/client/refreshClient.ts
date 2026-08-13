import axios from 'axios'
import { setupErrorInterceptor } from '@/api/core/interceptors/error'

export const refreshApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  timeout: 10000,
})

setupErrorInterceptor(refreshApi)