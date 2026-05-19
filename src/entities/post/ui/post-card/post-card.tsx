import { memo } from 'react'
import { View } from 'react-native'
import { useAppTheme } from '@shared/libs/theme'
import { dateService } from '@shared/services'
import { Post } from '@shared/ui/post'
import { PostFooter } from '@entities/post/ui/post-footer'
import { PostDetailsFragment } from '@entities/post/api/fragments/__generated__/post-details.fragment.generated'
import { getUserDisplayName } from '@entities/user'
import { AppText } from '@shared/ui/text/app-text'
import { getStyles } from './post-card.styles'

type PostCardProps = {
  post: PostDetailsFragment
  onCardPress: () => void
  onLikePress?: () => void
  onSharePress?: () => void
}

export const PostCard = memo(function PostCard({
  post,
  onLikePress,
  onSharePress,
  onCardPress,
}: PostCardProps) {
  const { theme } = useAppTheme()
  const { header, title, date } = getStyles({ theme })

  return (
    <Post
      mediaUrl={post.mediaUrl}
      onPress={onCardPress}
      isCard
      header={
        <View style={header}>
          <AppText
            style={title}
            text={post.title}
            variant="p2Medium16_22"
            numberOfLines={1}
            ellipsizeMode="tail"
          />
          <AppText
            style={date}
            text={dateService.format(post.createdAt)}
            variant="p6Regular14_20"
          />
        </View>
      }
      footer={
        <PostFooter
          isLiked={post.isLiked}
          likesCount={post.likesCount}
          avatarUrl={post.author.avatarUrl}
          authorName={getUserDisplayName(post.author)}
          onLikePress={onLikePress}
          onSharePress={onSharePress}
        />
      }
    />
  )
})
