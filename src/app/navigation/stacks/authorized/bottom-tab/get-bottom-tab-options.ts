import { AppTheme } from '@shared/libs/theme'
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'
import { TYPOGRAPHY } from '@shared/libs/typography'
import { moderateScale, verticalScale } from '@shared/libs/styles'

export const getBottomTabOptions = (
  theme: AppTheme,
): BottomTabNavigationOptions => ({
  headerShown: false,
  tabBarStyle: {
    position: 'absolute',
    height: moderateScale(100),
    backgroundColor: theme.color.background.primary,
    borderColor: 'transparent',
    elevation: 0,
  },
  tabBarLabelStyle: {
    ...TYPOGRAPHY.c1Regular12_16,
  },
  tabBarItemStyle: {
    paddingVertical: verticalScale(12),
  },
  tabBarActiveTintColor: theme.color.icon.positive,
  tabBarInactiveTintColor: theme.color.icon.tertiary,
})
