import { HeaderCore } from '@shared/ui/header/header-core'
import { AppText } from '@shared/ui/text/app-text'
import { AvatarDefault } from '@shared/ui/avatar/avatar-default'
import { Pressable, StyleProp, ViewStyle } from 'react-native'

type HeaderDefaultProps = {
  title: string
  onPressAvatar: () => void
  avatarUri?: string | null
  style?: StyleProp<ViewStyle>
}

export function HeaderDefault({
  title,
  avatarUri,
  onPressAvatar,
  style,
}: HeaderDefaultProps) {
  return (
    <HeaderCore
      style={style}
      leftComponent={<AppText text={title} variant="h2Medium32_36" />}
      rightComponent={
        <Pressable onPress={onPressAvatar}>
          <AvatarDefault uri={avatarUri} size="small" />
        </Pressable>
      }
    />
  )
}
