import { StyleSheet } from 'react-native'
import { moderateScale } from '@shared/libs/styles'
import { AppTheme } from '@shared/libs/theme'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: moderateScale(16),
      backgroundColor: theme.color.overlay.primary,
    },
    container: {
      width: '100%',
    },
  })
}
