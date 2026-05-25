import { useCallback, useMemo } from 'react'
import { useQuery } from '@apollo/client/react'
import { PostFilterType } from '@shared/libs/apollo/__generated__/schema-types'
import { PostsDocument } from '../api/query/__generated__/posts.query.generated'
import { POST_PAGE_SIZE } from '../constants/post-page'

export function useInfinitePosts(filter: PostFilterType) {
  const { data, loading, fetchMore, refetch, error } = useQuery(PostsDocument, {
    variables: {
      input: {
        type: filter,
        limit: POST_PAGE_SIZE,
        afterCursor: null,
      },
    },
    notifyOnNetworkStatusChange: true,
  })

  const posts = useMemo(() => {
    return data?.posts?.data ?? []
  }, [data])

  const initLoading = loading && !data

  const pageInfo = data?.posts?.pageInfo

  const hasNextPage = Boolean(pageInfo?.afterCursor)

  const loadMore = useCallback(() => {
    if (!hasNextPage || loading) return

    return fetchMore({
      variables: {
        input: {
          type: filter,
          limit: POST_PAGE_SIZE,
          afterCursor: pageInfo?.afterCursor,
        },
      },
    })
  }, [fetchMore, filter, pageInfo?.afterCursor, hasNextPage, loading])

  const refresh = useCallback(() => {
    return refetch({
      input: {
        type: filter,
        limit: POST_PAGE_SIZE,
        afterCursor: null,
      },
    })
  }, [refetch, filter])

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
