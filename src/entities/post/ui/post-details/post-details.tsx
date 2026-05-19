import { Post } from '@shared/ui/post'
import { useAppTheme } from '@shared/libs/theme'
import { dateService } from '@shared/services'
import { PostDetailsFragment } from '@entities/post/api/fragments/__generated__/post-details.fragment.generated'
import { getUserDisplayName } from '@entities/user'
import { PostFooter } from '@entities/post/ui/post-footer'
import { AppText } from '@shared/ui/text/app-text'
import { getStyles } from './post-details.styles'

type PostDetailsProps = {
  post: PostDetailsFragment
  onLikePress?: () => void
  onSharePress?: () => void
}

export function PostDetails({
  post,
  onLikePress,
  onSharePress,
}: PostDetailsProps) {
  const { theme } = useAppTheme()
  const { header } = getStyles({ theme })

  return (
    <Post
      mediaUrl={post.mediaUrl}
      description={post.description}
      header={
        <AppText
          style={header}
          text={dateService.format(post.createdAt)}
          variant="p6Regular14_20"
        />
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
}
