import { useCallback, useMemo } from 'react'
import { useQuery } from '@apollo/client/react'
import { FavoritePostsDocument } from '../api/query/__generated__/favorite-posts.query.generated'
import { POST_PAGE_SIZE } from '../constants/post-page'

export const useFavoritePosts = () => {
  const { data, loading, fetchMore, refetch, error } = useQuery(
    FavoritePostsDocument,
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
    return data?.favouritePosts?.data ?? []
  }, [data])

  const initLoading = loading && !data

  const pageInfo = data?.favouritePosts?.pageInfo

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
