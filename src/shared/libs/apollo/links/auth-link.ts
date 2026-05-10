import { SetContextLink } from '@apollo/client/link/context'

export const authLink = new SetContextLink(({ headers }) => {
  const token = null

  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  }
})
