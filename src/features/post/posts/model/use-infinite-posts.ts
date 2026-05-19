import { useCallback, useMemo } from 'react'
import { useQuery } from '@apollo/client/react'
import { PostFilterType } from '@shared/libs/apollo/__generated__/schema-types'
import { PostsDocument } from '@entities/post/api/query/__generated__/posts.query.generated'

const PAGE_SIZE = 10

export function useInfinitePosts(filter: PostFilterType) {
  const { data, loading, fetchMore, refetch, error } = useQuery(PostsDocument, {
    variables: {
      input: {
        type: filter,
        limit: PAGE_SIZE,
        afterCursor: null,
      },
    },
    notifyOnNetworkStatusChange: true,
  })

  const posts = useMemo(() => {
    return data?.posts?.data ?? []
  }, [data])

  const pageInfo = data?.posts?.pageInfo

  const hasNextPage = Boolean(pageInfo?.afterCursor)

  const loadMore = useCallback(() => {
    if (!hasNextPage || loading) return

    return fetchMore({
      variables: {
        input: {
          type: filter,
          limit: PAGE_SIZE,
          afterCursor: pageInfo?.afterCursor,
        },
      },
    })
  }, [fetchMore, filter, pageInfo?.afterCursor, hasNextPage, loading])

  const refresh = useCallback(() => {
    return refetch({
      input: {
        type: filter,
        limit: PAGE_SIZE,
        afterCursor: null,
      },
    })
  }, [refetch, filter])

  return {
    posts,
    error,
    loading,
    loadMore,
    refresh,
    hasNextPage,
  }
}
