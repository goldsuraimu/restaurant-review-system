import { refreshApi } from '@/api/client/refreshClient'

export function refreshTokenApi() {
  return refreshApi.post('/api/auth/refresh-token')
}