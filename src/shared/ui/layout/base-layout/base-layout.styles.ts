import { StyleSheet } from 'react-native'
import { AppTheme } from '@shared/libs/theme'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: theme.color.background.primary,
    },
  })
}
