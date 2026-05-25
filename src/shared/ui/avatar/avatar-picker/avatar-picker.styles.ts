import { StyleSheet } from 'react-native'
import { AppTheme } from '@shared/libs/theme'
import { APP_BORDER_RADIUS, moderateScale } from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    rootStyles: {
      position: 'relative',
      alignSelf: 'center',
    },
    wrapperStyles: {
      position: 'absolute',
      right: 0,
      bottom: 0,
      width: moderateScale(38),
      height: moderateScale(38),
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: APP_BORDER_RADIUS.full,
      backgroundColor: theme.color.control.iconAccent.initial,
    },
    iconStyles: {
      color: theme.color.icon.contrast,
      width: moderateScale(22),
      height: moderateScale(22),
    },
  })
}
