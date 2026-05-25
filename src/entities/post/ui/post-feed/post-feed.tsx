import { ForwardedRef, forwardRef } from 'react'
import { FlashList, FlashListProps, FlashListRef } from '@shopify/flash-list'
import { PostDetailsFragment } from '../../api/fragments/__generated__/post-details.fragment.generated'

type PostFeedProps = {
  data: PostDetailsFragment[]
  renderItem: FlashListProps<PostDetailsFragment>['renderItem']
  keyExtractor: FlashListProps<PostDetailsFragment>['keyExtractor']
  onEndReached?: () => void
  refreshControl?: FlashListProps<PostDetailsFragment>['refreshControl']
  onRefresh?: () => void
  refreshing?: boolean
  contentContainerStyle?: FlashListProps<PostDetailsFragment>['contentContainerStyle']
  ListEmptyComponent?: FlashListProps<PostDetailsFragment>['ListEmptyComponent']
  ItemSeparatorComponent?: FlashListProps<PostDetailsFragment>['ItemSeparatorComponent']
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
      ListEmptyComponent,
      ItemSeparatorComponent,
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
        ItemSeparatorComponent={ItemSeparatorComponent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={contentContainerStyle}
        ListEmptyComponent={ListEmptyComponent}
      />
    )
  },
)

PostFeed.displayName = 'PostFeed'
