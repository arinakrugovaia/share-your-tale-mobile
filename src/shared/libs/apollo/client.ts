import { ApolloClient, ApolloLink, HttpLink } from '@apollo/client'
import { BASE_URL } from './config'
import { apolloCache } from './cache'
import { authLink } from './links/auth-link'
import { errorLink } from './links/error-link'

const httpLink = new HttpLink({
  uri: BASE_URL,
})

const link = ApolloLink.from([errorLink, authLink, httpLink])

export const apolloClient = new ApolloClient({
  link,
  cache: apolloCache,
})
