export const ErrorCode = {
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
} as const
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode]

export const Status = {
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
}
export type Status = (typeof Status)[keyof typeof Status]

export type details = string

export class AppError extends Error {
  readonly code: ErrorCode
  readonly status: Status
  readonly details?: string

  constructor(code: ErrorCode, message: string, details?: string) {
    super(message)
    this.name = 'AppError'
    this.code = code
    this.status = Status[code]
    this.details = details
  }
}
