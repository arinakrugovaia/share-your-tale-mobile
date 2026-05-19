import { memo } from 'react'
import { Pressable, View } from 'react-native'
import { useAppTheme } from '@shared/libs/theme'
import { AvatarDefault } from '@shared/ui/avatar/avatar-default'
import { moderateScale } from '@shared/libs/styles'
import { AppText } from '@shared/ui/text/app-text'
import { HeartIcon, ShareIcon } from '@shared/assets/icons'
import { ButtonIcon } from '@shared/ui/button/button-icon'
import { getStyles } from './post-footer.styles'

type PostFooterProps = {
  avatarUrl?: string | null
  authorName: string
  likesCount: number
  isLiked: boolean
  onLikePress?: () => void
  onSharePress?: () => void
}

export const PostFooter = memo(function PostFooter({
  avatarUrl,
  authorName,
  likesCount,
  isLiked,
  onLikePress,
  onSharePress,
}: PostFooterProps) {
  const { theme } = useAppTheme()
  const { root, user, likes, actions } = getStyles()

  const likeIconFill = isLiked
    ? theme.color.icon.accent
    : theme.color.icon.initial

  return (
    <View style={root}>
      <View style={user}>
        <AvatarDefault size="xSmall" uri={avatarUrl ?? undefined} />
        <AppText
          text={authorName}
          variant="p6Regular14_20"
          color={theme.color.text.secondary}
        />
      </View>

      <View style={actions}>
        <Pressable
          style={likes}
          onPress={onLikePress}
          disabled={!onLikePress}
          accessibilityRole="button"
          accessibilityLabel="Like post"
        >
          <HeartIcon
            fill={likeIconFill}
            width={moderateScale(24)}
            height={moderateScale(24)}
          />
          <AppText
            text={String(likesCount)}
            variant="p6Regular14_20"
            color={theme.color.text.secondary}
          />
        </Pressable>

        <ButtonIcon
          icon={ShareIcon}
          onPress={onSharePress}
          disabled={!onSharePress}
        />
      </View>
    </View>
  )
})
