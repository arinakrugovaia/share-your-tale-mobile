import { AppTheme } from '@shared/libs/theme'
import { StyleSheet } from 'react-native'
import { APP_BORDER_RADIUS, moderateScale } from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
  isSelected: boolean
}

export const getStyles = ({ theme, isSelected }: StyleProps) => {
  const stateStyles = getStateStyles(theme)

  const currentStateStyles = isSelected
    ? stateStyles.checked
    : stateStyles.unchecked

  return {
    rootStyles: common.root,
    outerStyles: [common.outer, currentStateStyles.outer],
    innerStyles: [common.inner, { backgroundColor: theme.color.icon.positive }],
  }
}

const common = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
  },
  outer: {
    width: moderateScale(20),
    height: moderateScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: APP_BORDER_RADIUS.full,
  },
  inner: {
    width: moderateScale(8),
    height: moderateScale(8),
    borderRadius: APP_BORDER_RADIUS.full,
  },
})

const getStateStyles = (theme: AppTheme) => {
  const checked = StyleSheet.create({
    outer: {
      backgroundColor: theme.color.surface.default,
      borderColor: theme.color.surface.default,
    },
  })

  const unchecked = StyleSheet.create({
    outer: {
      backgroundColor: 'transparent',
      borderColor: theme.color.stroke.disabled,
    },
  })

  return {
    checked,
    unchecked,
  }
}
