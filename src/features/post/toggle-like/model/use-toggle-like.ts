import { useMutation } from '@apollo/client/react'
import { LikePostDocument } from '@entities/post/api/mutations/__generated__/post-like.mutation.generated'
import { UnlikePostDocument } from '@entities/post/api/mutations/__generated__/post-unlike.mutation.generated'

export const useToggleLike = () => {
  const [likePostMutation, likeState] = useMutation(LikePostDocument)
  const [unlikePostMutation, unlikeState] = useMutation(UnlikePostDocument)

  const handleToggleLike = async (id: string, isLiked: boolean) => {
    const mutation = isLiked ? unlikePostMutation : likePostMutation

    await mutation({
      variables: {
        input: { id },
      },

      update(cache) {
        cache.evict({ fieldName: 'favouritePosts' })

        cache.gc()
      },
    })
  }

  const loading = likeState.loading || unlikeState.loading
  const error = likeState.error || unlikeState.error

  return { toggleLike: handleToggleLike, loading, error }
}
