import { ErrorLink } from '@apollo/client/link/error'
import {
  CombinedGraphQLErrors,
  CombinedProtocolErrors,
} from '@apollo/client/errors'

const UNAUTHENTICATED = 'UNAUTHENTICATED'

export const errorLink = new ErrorLink(({ error, operation }) => {
  const operationName = operation.operationName

  if (CombinedGraphQLErrors.is(error)) {
    error.errors.forEach(({ message, path, extensions }) => {
      const code = extensions?.code

      if (__DEV__) {
        console.log('[GraphQL error]', {
          operation: operationName,

          message,
          path,
          code,
          variables: operation.variables,
        })
      }

      if (code === UNAUTHENTICATED) {
        /* TODO:
            - remove access token
            - logout user
            - reset navigation
        */
      }
    })
  } else if (CombinedProtocolErrors.is(error)) {
    error.errors.forEach(({ message, path, extensions }) => {
      if (__DEV__) {
        console.log('[Protocol error]', {
          operation: operationName,

          message,
          path,
          extensions,
        })
      }
    })
  } else {
    if (__DEV__) {
      console.log('[Network error]', {
        operation: operationName,

        error,
      })
    }
  }
})
