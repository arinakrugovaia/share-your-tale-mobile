import { ReactNode } from 'react'
import { View } from 'react-native'
import { useButton } from '../model/use-button'
import { ButtonCore } from '@shared/ui/button/button-core'
import { AppText } from '@shared/ui/text/app-text'
import { useAppTheme } from '@shared/libs/theme'
import { getStyles } from './button-text.styles'

export type ButtonTextVariant = 'base' | 'accent' | 'danger'
export type ButtonTextSize = 'base' | 'large'
export type ButtonTextState = 'initial' | 'pressed' | 'disabled'

export type ButtonTextProps = {
  text: string
  onPress: () => void
  disabled?: boolean
  size?: ButtonTextSize
  variant?: ButtonTextVariant
  underlined?: boolean
  leftSlot?: (color: string) => ReactNode
  rightSlot?: (color: string) => ReactNode
}

export function ButtonText({
  text,
  onPress,
  disabled = false,
  size = 'base',
  variant = 'base',
  underlined = false,
  leftSlot,
  rightSlot,
}: ButtonTextProps) {
  const { theme } = useAppTheme()
  const button = useButton({ disabled, onPress })

  const getButtonState = (): ButtonTextState => {
    if (button.disabled) return 'disabled'
    if (button.pressed) return 'pressed'

    return 'initial'
  }

  const { rootStyles, viewStyles, contentColor, underline } = getStyles({
    theme,
    variant,
    state: getButtonState(),
  })

  return (
    <ButtonCore
      style={rootStyles}
      disabled={button.disabled}
      onPress={button.onPress}
      onPressIn={button.onPressIn}
      onPressOut={button.onPressOut}
    >
      <View>
        <View style={viewStyles}>
          {leftSlot?.(contentColor)}

          <AppText
            text={text}
            color={contentColor}
            variant={size === 'base' ? 'p2Medium16_22' : 'p4Regular18_24'}
          />

          {rightSlot?.(contentColor)}
        </View>
        {underlined && <View style={underline} />}
      </View>
    </ButtonCore>
  )
}
