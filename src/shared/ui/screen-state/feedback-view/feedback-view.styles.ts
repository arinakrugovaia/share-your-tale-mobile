import { StyleSheet } from 'react-native'
import { moderateScale } from '@shared/libs/styles'
import { AppTheme } from '@shared/libs/theme'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    root: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      gap: moderateScale(24),
    },
    textStyles: {
      color: theme.color.text.primary,
      textAlign: 'center',
      maxWidth: '60%',
    },
  })
}
