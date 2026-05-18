import React from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { ButtonCore } from '@shared/ui/button/button-core'
import { useAppTheme } from '@shared/libs/theme'
import { useButton } from '../model/use-button'
import { getStyles } from './button-icon.styles'

export type ButtonIconVariant = 'base' | 'circleS' | 'circleM' | 'circleL'
export type ButtonIconState = 'initial' | 'pressed' | 'disabled'

type ButtonIconProps = {
  icon: React.FC<{
    fill?: string
    stroke?: string
    height?: number
    width?: number
  }>
  isIconOutline?: boolean
  variant?: ButtonIconVariant
  disabled?: boolean
  onPress?: () => void
  style?: StyleProp<ViewStyle>
}

export function ButtonIcon({
  icon,
  isIconOutline = false,
  variant = 'base',
  disabled = false,
  onPress,
  style,
}: ButtonIconProps) {
  const { theme } = useAppTheme()
  const button = useButton({ disabled, onPress })

  const getButtonState = (): ButtonIconState => {
    if (button.disabled) return 'disabled'
    if (button.pressed) return 'pressed'

    return 'initial'
  }

  const { rootStyles, viewStyles, iconColor, iconSize } = getStyles({
    theme,
    variant,
    state: getButtonState(),
  })

  const Icon = icon

  return (
    <ButtonCore
      style={[rootStyles, style]}
      disabled={button.disabled}
      onPress={button.onPress}
      onPressIn={button.onPressIn}
      onPressOut={button.onPressOut}
    >
      <View style={viewStyles}>
        <Icon
          fill={isIconOutline ? undefined : iconColor}
          stroke={isIconOutline ? iconColor : undefined}
          height={iconSize}
          width={iconSize}
        />
      </View>
    </ButtonCore>
  )
}
