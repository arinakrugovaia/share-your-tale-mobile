import { InMemoryCache } from '@apollo/client'

export const apolloCache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        posts: {
          keyArgs: ['input', ['type']],

          merge: (existing, incoming) => {
            if (!existing) {
              return incoming
            }

            return {
              ...incoming,

              data: [...(existing.data ?? []), ...(incoming.data ?? [])],
            }
          },
        },
      },
    },
    PostModel: {
      keyFields: ['id'],
    },

    UserModel: {
      keyFields: ['id'],
    },
  },
})
