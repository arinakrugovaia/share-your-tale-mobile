import { APP_BORDER_RADIUS, APP_SPACING, AppTheme } from '@shared/libs/theme'
import { StyleSheet } from 'react-native'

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
    gap: APP_SPACING[8],
  },
  outer: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: APP_BORDER_RADIUS.full,
  },
  inner: {
    width: 8,
    height: 8,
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
