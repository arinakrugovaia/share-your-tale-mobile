import { Pressable, StyleProp, View, ViewStyle } from 'react-native'
import { useAppTheme } from '@shared/libs/theme'
import { ModalCore, ModalCoreProps } from '../modal-core'
import { getStyles } from './modal-default.styles'

type ModalDefaultProps = {
  contentContainerStyles?: StyleProp<ViewStyle>
  onPressOverlay?: () => void
} & ModalCoreProps

export function ModalDefault({
  children,
  visible,
  onPressOverlay,
  contentContainerStyles,
}: ModalDefaultProps) {
  const { theme } = useAppTheme()
  const { overlay, container } = getStyles({ theme })

  return (
    <ModalCore visible={visible}>
      <Pressable style={overlay} onPress={onPressOverlay}>
        <View style={[container, contentContainerStyles]}>{children}</View>
      </Pressable>
    </ModalCore>
  )
}
