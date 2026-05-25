import { useMutation } from '@apollo/client/react'
import { CreatePostDocument } from '@entities/post/api/mutations/__generated__/post-create.mutation.generated'
import { useCallback } from 'react'
import { CreatePostRequest } from '@shared/libs/apollo/__generated__/schema-types'

export const useCreatePost = () => {
  const [createPostMutation, { loading }] = useMutation(CreatePostDocument)

  const handleCreatePost = useCallback(
    async (input: CreatePostRequest) => {
      await createPostMutation({
        variables: {
          input,
        },

        update(cache) {
          cache.evict({ fieldName: 'myPosts' })
          cache.evict({ fieldName: 'posts' })

          cache.gc()
        },
      })
    },
    [createPostMutation],
  )

  return { createPost: handleCreatePost, loading }
}
