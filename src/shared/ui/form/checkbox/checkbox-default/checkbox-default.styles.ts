import { AppTheme } from '@shared/libs/theme'
import { APP_BORDER_RADIUS, moderateScale } from '@shared/libs/styles'
import { StyleSheet } from 'react-native'

type StyleProps = {
  theme: AppTheme
  isChecked: boolean
}

export const getStyles = ({ theme, isChecked }: StyleProps) => {
  const stateStyles = getStateStyles(theme)

  const currentStateStyles = isChecked
    ? stateStyles.checked
    : stateStyles.unchecked

  return {
    rootStyles: commonStyles.root,
    checkboxStyles: [commonStyles.checkbox, currentStateStyles.checkbox],
  }
}

const commonStyles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
  },

  checkbox: {
    width: moderateScale(20),
    height: moderateScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: APP_BORDER_RADIUS.xSmall,
  },
})

const getStateStyles = (theme: AppTheme) => {
  const checked = StyleSheet.create({
    checkbox: {
      backgroundColor: theme.color.surface.default,
      borderColor: theme.color.surface.default,
    },
  })

  const unchecked = StyleSheet.create({
    checkbox: {
      backgroundColor: 'transparent',
      borderColor: theme.color.stroke.disabled,
    },
  })

  return {
    checked,
    unchecked,
  }
}
