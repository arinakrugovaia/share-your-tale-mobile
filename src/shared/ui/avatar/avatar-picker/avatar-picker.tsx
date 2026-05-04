import { AvatarDefault } from '@shared/ui/avatar/avatar-default'
import { Pressable, View } from 'react-native'
import { useAppTheme } from '@shared/libs/theme'
import { CameraIcon } from '@shared/assets/icons'
import { getStyles } from './avatar-picker.styles'

type AvatarPickerProps = {
  uri?: string
  onPress: () => void
}

export function AvatarPicker({ uri, onPress }: AvatarPickerProps) {
  const { theme } = useAppTheme()
  const { rootStyles, wrapperStyles, iconStyles } = getStyles({ theme })

  return (
    <Pressable style={rootStyles} onPress={onPress}>
      <View>
        <AvatarDefault uri={uri} size="large" />

        <View style={wrapperStyles}>
          <CameraIcon
            fill={iconStyles.color}
            width={iconStyles.width}
            height={iconStyles.height}
          />
        </View>
      </View>
    </Pressable>
  )
}
