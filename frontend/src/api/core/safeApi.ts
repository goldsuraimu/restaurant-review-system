import type { AxiosPromise } from 'axios'

import { handleError } from '@/api/error/handlers/handleError'
import { isApiError } from '@/utils/type-guards'

import type { ApiError } from '@/types'

export async function safeApi<T>(
  apiCall: AxiosPromise<T>
): Promise<
  | { ok: true; data: T }
  | { ok: false; error: ApiError }
> {
  try {
    const { data } = await apiCall
    return { ok: true, data }
  } catch (err: unknown) {

    // 其他錯誤
    const apiErr = isApiError(err) ? err : handleError(err)

    if (import.meta.env.DEV) {
      console.error('API Error:', {
        ...apiErr,
        debugMessage: apiErr.debugMessage,
        requestId: apiErr.requestId,
      })
    }

    return { ok: false, error: apiErr }
  }
}
