import { useMutation } from '@apollo/client/react'
import { DeletePostDocument } from '@entities/post/api/mutations/__generated__/post-delete.mutation.generated'
import { useCallback } from 'react'

export const useDeletePost = () => {
  const [deleteMutation, { loading }] = useMutation(DeletePostDocument)

  const handleDeletePost = useCallback(
    async (id: string) => {
      const response = await deleteMutation({
        variables: {
          input: {
            id,
          },
        },

        optimisticResponse: {
          postDelete: {
            __typename: 'DeletePostResponse',
            id,
            ok: true,
          },
        },

        update(cache) {
          cache.modify({
            fields: {
              myPosts(existing, { readField }) {
                if (!existing) return existing

                return {
                  ...existing,
                  data: existing.data.filter(
                    (postRef: any) => readField('id', postRef) !== id,
                  ),
                }
              },
            },
          })

          cache.evict({
            id: cache.identify({
              __typename: 'PostModel',
              id,
            }),
          })

          cache.gc()
        },
      })

      if (!response?.data?.postDelete.ok) {
        throw Error('Failed to delete post')
      }
    },
    [deleteMutation],
  )

  return { deletePost: handleDeletePost, loading }
}
