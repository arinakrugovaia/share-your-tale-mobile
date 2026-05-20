import { View, Image } from 'react-native'
import { UserIcon } from '@shared/assets/icons'
import { useAppTheme } from '@shared/libs/theme'
import { isValidUrl } from '@shared/helpers'
import { getStyles } from './avatar-default.styles'

export type AvatarDefaultSize = 'xSmall' | 'small' | 'medium' | 'large'

type AvatarDefaultProps = {
  uri?: string | null
  size?: AvatarDefaultSize
}

export function AvatarDefault({ uri, size = 'medium' }: AvatarDefaultProps) {
  const { theme } = useAppTheme()
  const { rootStyles, imageStyles, fallbackRoot, fallbackIcon } = getStyles({
    theme,
    size,
  })

  const hasImage = isValidUrl(uri)

  const fallback = (
    <View style={fallbackRoot}>
      <UserIcon
        fill={fallbackIcon.color}
        width={fallbackIcon.width}
        height={fallbackIcon.height}
      />
    </View>
  )

  return (
    <View style={rootStyles}>
      {hasImage ? (
        <Image source={{ uri: uri ?? undefined }} style={imageStyles} />
      ) : (
        fallback
      )}
    </View>
  )
}
