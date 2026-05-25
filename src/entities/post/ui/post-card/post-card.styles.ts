import { AppTheme } from '@shared/libs/theme'
import { StyleSheet } from 'react-native'
import { moderateScale } from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    title: {
      maxWidth: moderateScale(200),

      color: theme.color.text.primary,
    },
    date: {
      color: theme.color.text.secondary,
    },
  })
}
