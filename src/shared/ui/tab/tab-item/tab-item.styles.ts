import { AppTheme } from '@shared/libs/theme'
import { StyleSheet } from 'react-native'
import { moderateScale } from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
  active: boolean
}

export const getStyles = ({ theme, active }: StyleProps) => {
  const stateStyles = getStateStyles(theme)

  const currentStateStyles = active ? stateStyles.active : stateStyles.base

  return {
    rootStyles: [commonStyles.root, currentStateStyles.root],
    textStyles: currentStateStyles.text,
  }
}

const commonStyles = StyleSheet.create({
  root: {
    flex: 1,
    height: moderateScale(48),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
})

const getStateStyles = (theme: AppTheme) => {
  const base = StyleSheet.create({
    root: {
      backgroundColor: theme.color.control.tab.initial,
    },
    text: {
      color: theme.color.text.primary,
    },
  })

  const active = StyleSheet.create({
    root: {
      backgroundColor: theme.color.control.tab.active,
    },
    text: {
      color: theme.color.text.contrast,
    },
  })

  return {
    base,
    active,
  }
}
