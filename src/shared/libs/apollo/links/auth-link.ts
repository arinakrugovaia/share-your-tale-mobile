import { SetContextLink } from '@apollo/client/link/context'
import { tokenStorage } from '@shared/storage'

export const authLink = new SetContextLink(async ({ headers }) => {
  const token = await tokenStorage.getToken()

  return {
    headers: {
      ...headers,
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  }
})
