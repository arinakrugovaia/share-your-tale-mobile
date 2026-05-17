import { useQuery } from '@apollo/client/react'
import { PostDocument } from '@entities/post/api/query/__generated__/post.query.generated'

export const usePost = (postId: string) => {
  const { data, loading, error } = useQuery(PostDocument, {
    variables: {
      input: {
        id: postId,
      },
    },
  })

  return {
    post: data?.post,
    loading,
    error,
  }
}
