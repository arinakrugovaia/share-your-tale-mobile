import { ForwardedRef, forwardRef } from 'react'
import { FlashList, FlashListProps, FlashListRef } from '@shopify/flash-list'
import { PostDetailsFragment } from '@entities/post/api/fragments/__generated__/post-details.fragment.generated'

type PostFeedProps = {
  data: PostDetailsFragment[]
  renderItem: FlashListProps<PostDetailsFragment>['renderItem']
  keyExtractor: FlashListProps<PostDetailsFragment>['keyExtractor']
  onEndReached?: () => void
  refreshControl?: FlashListProps<PostDetailsFragment>['refreshControl']
  onRefresh?: () => void
  refreshing?: boolean
  loadingMore?: boolean
  contentContainerStyle?: FlashListProps<PostDetailsFragment>['contentContainerStyle']
}

export const PostFeed = forwardRef(
  (
    {
      data,
      renderItem,
      keyExtractor,
      onEndReached,
      refreshControl,
      onRefresh,
      refreshing = false,
      contentContainerStyle,
    }: PostFeedProps,
    ref: ForwardedRef<FlashListRef<PostDetailsFragment>>,
  ) => {
    return (
      <FlashList
        ref={ref}
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        refreshControl={refreshControl}
        refreshing={refreshing}
        onRefresh={onRefresh}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={contentContainerStyle}
      />
    )
  },
)

PostFeed.displayName = 'PostFeed'
