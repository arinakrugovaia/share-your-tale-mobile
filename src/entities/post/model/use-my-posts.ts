import { useCallback, useMemo } from 'react'
import { useQuery } from '@apollo/client/react'
import { MyPostsDocument } from '../api/query/__generated__/my-posts.query.generated'
import { POST_PAGE_SIZE } from '../constants/post-page'

export const useMyPosts = () => {
  const { data, loading, error, refetch, fetchMore } = useQuery(
    MyPostsDocument,
    {
      variables: {
        input: {
          limit: POST_PAGE_SIZE,
          afterCursor: null,
        },
      },
    },
  )

  const posts = useMemo(() => {
    return data?.myPosts?.data ?? []
  }, [data])

  const initLoading = loading && !data

  const pageInfo = data?.myPosts?.pageInfo

  const hasNextPage = Boolean(pageInfo?.afterCursor)

  const loadMore = useCallback(() => {
    if (!hasNextPage || loading) return

    return fetchMore({
      variables: {
        input: {
          limit: POST_PAGE_SIZE,
          afterCursor: pageInfo?.afterCursor,
        },
      },
    })
  }, [fetchMore, pageInfo?.afterCursor, hasNextPage, loading])

  const refresh = useCallback(() => {
    return refetch({
      input: {
        limit: POST_PAGE_SIZE,
        afterCursor: null,
      },
    })
  }, [refetch])

  return {
    posts,
    error,
    loading,
    initLoading,
    loadMore,
    refresh,
    hasNextPage,
  }
}
