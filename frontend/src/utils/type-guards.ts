import type {
  ActionResult,
  ApiError,
  ApiErrorType
} from '@/types'

export function isReasonFailure<
  R extends string
  >(result: ActionResult<any, R>)
  : result is { ok: false; reason: R } {
  return 'reason' in result;
}


const API_ERROR_TYPES: readonly ApiErrorType[] = [
  'RESPONSE_ERROR',
  'NETWORK_ERROR',
  'CLIENT_ERROR',
  'CONFIG_ERROR',
  'VALIDATION_ERROR',
]

export function isApiError(
  err: unknown
): err is ApiError {
  if (typeof err !== 'object' || err === null) {
    return false
  }

  const error = err as Record<string, unknown>

  return (
    typeof error.type === 'string' &&
    API_ERROR_TYPES.includes(error.type as ApiErrorType) &&
    typeof error.message === 'string'
  )
}