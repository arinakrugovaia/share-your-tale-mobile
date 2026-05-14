import { APP_LIGHT_THEME_ID, AppTheme } from '@shared/libs/theme'
import { InputState } from '../model/types'
import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
  state: InputState
}

export const getStyles = ({ theme, state }: StyleProps) => {
  const commonStyles = getCommonStyles(theme)
  const stateColors = getStateColors(theme)

  const currentStateColor = stateColors[state]

  return {
    containerStyles: [
      commonStyles.container,
      { borderColor: currentStateColor.stroke },
    ],
    inputStyles: [commonStyles.input, { color: currentStateColor.text }],
    labelStyles: [commonStyles.label],
    textStyles: [commonStyles.text, { color: currentStateColor.text }],
    iconColor: currentStateColor.icon,
  }
}

const getCommonStyles = (theme: AppTheme) => {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      height: moderateScale(48),
      width: '100%',
      borderBottomWidth: 1,
      marginVertical: verticalScale(2),
    },

    input: {
      height: '100%',
    },

    label: {
      color: theme.color.text.secondary,
    },

    text: {
      marginVertical: verticalScale(4),
    },
  })
}

const getStateColors = (theme: AppTheme) => {
  const isLight = theme.id === APP_LIGHT_THEME_ID

  return {
    initial: {
      text: theme.color.text.secondary,
      stroke: isLight ? theme.color.stroke.accent : theme.color.text.secondary,
      icon: theme.color.text.secondary,
    },
    typing: {
      text: theme.color.text.primary,
      stroke: theme.color.stroke.accent,
      icon: theme.color.text.primary,
    },
    filled: {
      text: theme.color.text.primary,
      stroke: theme.color.stroke.accent,
      icon: theme.color.text.primary,
    },
    disabled: {
      text: theme.color.text.secondary,
      stroke: theme.color.text.secondary,
      icon: theme.color.text.secondary,
    },
    success: {
      text: theme.color.text.positive,
      stroke: theme.color.stroke.positive,
      icon: theme.color.text.positive,
    },
    error: {
      text: theme.color.text.negative,
      stroke: theme.color.stroke.negative,
      icon: theme.color.text.negative,
    },
  }
}
