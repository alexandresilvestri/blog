import { Elysia } from 'elysia'
import * as Sentry from '@sentry/bun'
import { AppError } from './errors'

export const errorHandler = new Elysia({ name: 'error-handler' })
  .error({ APP_ERROR: AppError })
  .onError({ as: 'global' }, ({ code, error, set }) => {

    if (error instanceof AppError ) {
      set.status = error.status
      return { error: { code: error.code, message: error.message }}
    }

    switch (code) {
      case 'VALIDATION':
        set.status = 422
        return  { error: { code: 'VALIDATION', message: error.message }}
      case 'NOT_FOUND':
        set.status = 404
        return { error: { code: 'NOT_FOUND', message: 'Route not found'}}
    }

    Sentry.captureException(error)
    set.status = 500
    return { error: { code: 'INTERNAL', message: 'Internal server' }}
  })
