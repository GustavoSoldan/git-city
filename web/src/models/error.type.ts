import type { AxiosError } from 'axios'

/** A função devolve só o código; o texto fica nas traduções, em `errors`. */
export type ApiErrorCode =
  'invalid_username' | 'not_found' | 'rate_limited' | 'unexpected'

export interface ApiErrorResponse {
  code: ApiErrorCode
}

export type ApiError = AxiosError<ApiErrorResponse>
