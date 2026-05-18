import { ForwardedRef, forwardRef, useCallback } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { FlashList, FlashListRef } from '@shopify/flash-list'
import { PostCard, PostCardSkeleton, PostFeed } from '@entities/post/ui'
import { FeedbackView } from '@shared/ui/screen-state/feedback-view'
import { PostDetailsFragment } from '@entities/post/api/fragments/__generated__/post-details.fragment.generated'
import { useToggleLike } from '@features/post/toggle-like'
import { useSharePost } from '@features/post/share-post'

type PostsListProps = {
  posts: PostDetailsFragment[]
  loading: boolean
  initLoading: boolean
  error?: unknown
  onLoadMore: () => void
  onRefresh: () => void
  onPostPress: (id: string) => void
  errorDescription: string
  emptyDescription: string
  contentContainerStyle?: StyleProp<ViewStyle>
}

export const PostsList = forwardRef(
  (
    {
      posts,
      loading,
      initLoading,
      error,
      onLoadMore,
      onRefresh,
      onPostPress,
      errorDescription,
      emptyDescription,
      contentContainerStyle,
    }: PostsListProps,
    ref: ForwardedRef<FlashListRef<PostDetailsFragment>>,
  ) => {
    const { toggleLike } = useToggleLike()
    const { sharePost } = useSharePost()

    const renderItem = useCallback(
      ({ item }: { item: PostDetailsFragment }) => (
        <PostCard
          post={item}
          onCardPress={() => onPostPress(item.id)}
          onLikePress={() => toggleLike(item.id, item.isLiked)}
          onSharePress={() => sharePost(item.id, item.title)}
        />
      ),
      [onPostPress, toggleLike, sharePost],
    )

    if (initLoading)
      return (
        <FlashList
          contentContainerStyle={contentContainerStyle}
          data={Array.from({ length: 6 })}
          renderItem={({ index }) => <PostCardSkeleton key={index} />}
        />
      )

    return (
      <PostFeed
        ref={ref}
        data={posts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        onEndReached={onLoadMore}
        contentContainerStyle={contentContainerStyle}
        refreshing={loading}
        onRefresh={onRefresh}
        ListEmptyComponent={
          error ? (
            <FeedbackView
              style={contentContainerStyle}
              description={errorDescription}
            />
          ) : (
            <FeedbackView
              style={contentContainerStyle}
              description={emptyDescription}
            />
          )
        }
      />
    )
  },
)

PostsList.displayName = 'PostsList'
