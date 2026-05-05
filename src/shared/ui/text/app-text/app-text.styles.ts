import { AppTheme } from '@shared/libs/theme'
import { TYPOGRAPHY, TypographyVariantType } from '@shared/libs/typography'
import { StyleSheet } from 'react-native'

type StyleProps = {
  theme: AppTheme
  variant?: TypographyVariantType
  color?: string
}

export const getStyles = ({ theme, variant, color }: StyleProps) => {
  return StyleSheet.create({
    textStyles: {
      color: color || theme.color.text.primary,
      ...TYPOGRAPHY[variant ?? 'p2Medium16_22'],
    },
  })
}
