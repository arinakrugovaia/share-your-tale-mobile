import { StyleSheet } from 'react-native'
import { AppTheme } from '@shared/libs/theme'
import absoluteFill = StyleSheet.absoluteFill

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: theme.color.background.primary,
    },
    overlayStyles: {
      ...absoluteFill,
      alignItems: 'center',
      justifyContent: 'center',
    },
  })
}
