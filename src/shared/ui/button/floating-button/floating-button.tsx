import React from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { useAppTheme } from '@shared/libs/theme'
import { ButtonIcon } from '@shared/ui/button/button-icon'
import { getStyles } from './floating-button.styles'

type FloatingButtonProps = {
  icon: React.FC<{
    fill?: string
    stroke?: string
    height?: number
    width?: number
  }>
  onPress: () => void
  isIconOutline?: boolean
  disabled?: boolean
  style?: StyleProp<ViewStyle>
  bottomOffset?: number
}

export function FloatingButton({
  icon,
  onPress,
  isIconOutline,
  disabled,
  bottomOffset,
  style,
}: FloatingButtonProps) {
  const { theme } = useAppTheme()
  const { root } = getStyles({ theme, bottomOffset })

  return (
    <ButtonIcon
      variant="circleL"
      style={[root, style]}
      icon={icon}
      disabled={disabled}
      onPress={onPress}
      isIconOutline={isIconOutline}
    />
  )
}
