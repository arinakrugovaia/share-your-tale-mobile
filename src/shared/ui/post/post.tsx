import { ReactNode } from 'react'
import { Image, Pressable, View } from 'react-native'
import { AppText } from '@shared/ui/text/app-text'
import { useAppTheme } from '@shared/libs/theme'
import { getStyles } from '@shared/ui/post/post.styles'

export type PostProps = {
  mediaUrl: string
  isCard?: boolean
  header?: ReactNode
  footer?: ReactNode
  description?: string
  onPress?: () => void
}

export function Post({
  mediaUrl,
  isCard = false,
  header,
  footer,
  description,
  onPress,
}: PostProps) {
  const { theme } = useAppTheme()
  const { root, image, text } = getStyles({ theme, isCard })

  return (
    <Pressable onPress={onPress} disabled={!onPress}>
      <View style={root}>
        {header}

        <Image style={image} source={{ uri: mediaUrl }} resizeMode="cover" />

        {description?.trim() && (
          <AppText style={text} text={description} variant="p6Regular14_20" />
        )}

        {footer}
      </View>
    </Pressable>
  )
}
