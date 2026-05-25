import { ForwardedRef, forwardRef, useCallback } from 'react'
import { StyleProp, View, ViewStyle, RefreshControl } from 'react-native'
import { FlashList, FlashListRef } from '@shopify/flash-list'
import { PostCard, PostCardSkeleton, PostFeed } from '@entities/post/ui'
import { FeedbackView } from '@shared/ui/screen-state/feedback-view'
import { DeletableItem } from '@shared/ui/deletable-item/deletable-item'
import { PostDetailsFragment } from '@entities/post/api/fragments/__generated__/post-details.fragment.generated'
import { useAppTheme } from '@shared/libs/theme'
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
  onPostDelete?: (id: string) => void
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
      onPostDelete,
      errorDescription,
      emptyDescription,
      contentContainerStyle,
    }: PostsListProps,
    ref: ForwardedRef<FlashListRef<PostDetailsFragment>>,
  ) => {
    const { theme } = useAppTheme()

    const { toggleLike } = useToggleLike()
    const { sharePost } = useSharePost()

    const renderItem = useCallback(
      ({ item }: { item: PostDetailsFragment }) => {
        const Card = (
          <PostCard
            post={item}
            onCardPress={() => onPostPress(item.id)}
            onLikePress={() => toggleLike(item.id, item.isLiked)}
            onSharePress={() => sharePost(item.id, item.title)}
          />
        )

        if (!!onPostDelete) {
          return (
            <DeletableItem onDelete={() => onPostDelete(item.id)}>
              {Card}
            </DeletableItem>
          )
        }

        return Card
      },
      [onPostPress, onPostDelete, toggleLike, sharePost],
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
        ItemSeparatorComponent={() => <View style={{ height: 4 }} />}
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
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={onRefresh}
            tintColor={theme.color.icon.secondary}
            colors={[theme.color.icon.secondary]}
          />
        }
      />
    )
  },
)

PostsList.displayName = 'PostsList'
