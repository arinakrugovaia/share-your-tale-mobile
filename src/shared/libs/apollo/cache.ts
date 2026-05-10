import { InMemoryCache } from '@apollo/client'

export const apolloCache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        posts: {
          keyArgs: [['input', 'type']],

          merge: (existing, incoming) => {
            const unique = new Map()

            const existingData = existing?.data ?? []

            const incomingData = incoming?.data ?? []

            const merged = [...existingData, ...incomingData]

            for (const item of merged) {
              unique.set(item.id, item)
            }

            return {
              ...incoming,
              data: Array.from(unique.values()),
            }
          },
        },
      },
    },
  },
})
