import { StyleProp, Text, TextProps, TextStyle } from 'react-native'
import { TypographyVariantType } from '@shared/libs/typography'
import { useAppTheme } from '@shared/libs/theme'
import { getStyles } from './app-text.styles'

type AppTextProps = {
  text: string
  variant: TypographyVariantType
  color?: string
  style?: StyleProp<TextStyle>
} & TextProps

export function AppText({
  text,
  variant,
  color,
  style,
  ...textProps
}: AppTextProps) {
  const { theme } = useAppTheme()
  const { textStyles } = getStyles({ theme, variant, color })

  return (
    <Text style={[textStyles, style]} {...textProps}>
      {text}
    </Text>
  )
}
