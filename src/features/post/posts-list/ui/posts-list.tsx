import { ForwardedRef, forwardRef, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { StyleProp, ViewStyle } from 'react-native'
import { FlashList, FlashListRef } from '@shopify/flash-list'
import { PostCard, PostCardSkeleton, PostFeed } from '@entities/post/ui'
import { FeedbackView } from '@shared/ui/screen-state/feedback-view'
import { PostDetailsFragment } from '@entities/post/api/fragments/__generated__/post-details.fragment.generated'
import { PostFilterType } from '@shared/libs/apollo/__generated__/schema-types'
import { useInfinitePosts } from '../model/use-infinite-posts'
import { useToggleLike } from '../../toggle-like'
import { useSharePost } from '../../share-post'

type PostsListProps = {
  filter: PostFilterType
  onPostPress: (id: string) => void
  contentContainerStyle?: StyleProp<ViewStyle>
}

export const PostsList = forwardRef(
  (
    { filter, contentContainerStyle, onPostPress }: PostsListProps,
    ref: ForwardedRef<FlashListRef<PostDetailsFragment>>,
  ) => {
    const { t } = useTranslation()

    const { posts, loadMore, loading, refresh, error } =
      useInfinitePosts(filter)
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

    const isPostsLoading = loading && !posts.length
    const isPostsEmpty = !loading && !posts.length

    if (error)
      return (
        <FeedbackView
          style={contentContainerStyle}
          description={t('somethingWrong')}
        />
      )

    if (isPostsEmpty)
      return (
        <FeedbackView
          style={contentContainerStyle}
          description={t('noPosts')}
        />
      )

    if (isPostsLoading) {
      return (
        <FlashList
          contentContainerStyle={contentContainerStyle}
          data={Array.from({ length: 6 })}
          renderItem={({ index }) => <PostCardSkeleton key={index} />}
        />
      )
    }

    return (
      <PostFeed
        key={filter}
        ref={ref}
        data={posts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        onEndReached={loadMore}
        contentContainerStyle={contentContainerStyle}
        refreshing={loading}
        onRefresh={refresh}
      />
    )
  },
)

PostsList.displayName = 'PostsList'
