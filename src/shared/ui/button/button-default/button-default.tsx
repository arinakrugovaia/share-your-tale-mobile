import { ButtonCore } from '@shared/ui/button/button-core'
import { ReactNode } from 'react'
import { View } from 'react-native'
import { useButton } from '../model/use-button'
import { useAppTheme } from '@shared/libs/theme'
import { AppText } from '@shared/ui/text/app-text'
import { Loader } from '@shared/ui/loader'
import { getStyles } from './button-default.styles'

export type ButtonDefaultVariant = 'primary' | 'secondary'
export type ButtonDefaultSize = 'small' | 'medium' | 'large'
export type ButtonDefaultState =
  | 'initial'
  | 'pressed'
  | 'loading'
  | 'disabled'
  | 'delete'

export type ButtonDefaultProps = {
  text: string
  onPress: () => void
  disabled?: boolean
  loading?: boolean
  variant?: ButtonDefaultVariant
  size?: ButtonDefaultSize
  leftSlot?: (color: string) => ReactNode
  rightSlot?: (color: string) => ReactNode
  isDelete?: boolean
}

export function ButtonDefault({
  text,
  variant = 'primary',
  size = 'medium',
  rightSlot,
  leftSlot,
  isDelete = false,
  loading = false,
  disabled = false,
  onPress,
}: ButtonDefaultProps) {
  const { theme } = useAppTheme()
  const button = useButton({ loading, disabled, onPress })

  const getButtonState = (): ButtonDefaultState => {
    if (button.disabled) return 'disabled'
    if (button.loading) return 'loading'
    if (isDelete) return 'delete'
    if (button.pressed) return 'pressed'

    return 'initial'
  }

  const { rootStyles, viewStyles, textStyles, slotColor } = getStyles({
    theme,
    variant,
    size,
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
      <View style={viewStyles}>
        {loading ? (
          <Loader
            color={theme.color.icon.accent}
            backgroundColor={theme.color.icon.onColor}
          />
        ) : (
          <>
            {leftSlot?.(slotColor)}
            <AppText text={text} variant="p2Medium16_16" style={textStyles} />
            {rightSlot?.(slotColor)}
          </>
        )}
      </View>
    </ButtonCore>
  )
}
