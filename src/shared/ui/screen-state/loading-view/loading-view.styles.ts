import { StyleSheet } from 'react-native'
import { AppTheme } from '@shared/libs/theme'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    root: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    loader: {
      color: theme.color.icon.accent,
      backgroundColor: theme.color.background.tertiary,
    },
  })
}
