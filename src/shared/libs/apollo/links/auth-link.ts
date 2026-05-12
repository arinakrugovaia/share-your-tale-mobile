import { SetContextLink } from '@apollo/client/link/context'
import { tokenStorage } from '@shared/storage'

export const authLink = new SetContextLink(({ headers }) => {
  const token = tokenStorage.getToken()

  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  }
})
