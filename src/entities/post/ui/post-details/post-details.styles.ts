import { StyleSheet } from 'react-native'
import { AppTheme } from '@shared/libs/theme'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    header: {
      textAlign: 'center',
      color: theme.color.text.secondary,
    },
  })
}
