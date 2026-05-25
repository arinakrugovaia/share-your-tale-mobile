import { DrawerContentComponentProps } from '@react-navigation/drawer'
import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { APP_LIGHT_THEME_ID, useAppTheme } from '@shared/libs/theme'
import { ROUTES } from '@shared/navigation'
import { AvatarDefault } from '@shared/ui/avatar/avatar-default'
import { AppText } from '@shared/ui/text/app-text'
import { ButtonText } from '@shared/ui/button/button-text'
import { ExitIcon, MoonIcon, SunIcon, UserIcon } from '@shared/assets/icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { getStyles } from './drawer.styles'

type AppDrawerProps = {
  userAvatarUrl?: string | null
  username?: string | null
  onLogout: () => void
} & DrawerContentComponentProps

export function AppDrawer({
  navigation,
  userAvatarUrl,
  username,
  onLogout,
}: AppDrawerProps) {
  const { t } = useTranslation('common')
  const { theme, toggleTheme } = useAppTheme()
  const insets = useSafeAreaInsets()

  const isThemeLight = theme.id === APP_LIGHT_THEME_ID

  const { root, avatarContainer, navContainer, themeButton } = getStyles({
    theme,
    insets,
  })

  return (
    <View style={root}>
      <View style={avatarContainer}>
        <AvatarDefault uri={userAvatarUrl} size="medium" />
        <AppText
          text={username ?? t('user')}
          variant="h3SemiBold20_26"
          color={theme.color.text.primary}
        />
      </View>

      <View style={navContainer}>
        <ButtonText
          leftSlot={(color) => <UserIcon fill={color} width={24} height={24} />}
          text={t('profile')}
          onPress={() =>
            navigation.navigate(ROUTES.AUTHORIZED.ROOT, {
              screen: ROUTES.AUTHORIZED.EDIT_PROFILE,
            })
          }
          size="large"
        />

        <ButtonText
          leftSlot={(color) => <ExitIcon fill={color} width={24} height={24} />}
          text={t('exit')}
          onPress={onLogout}
          size="large"
        />
      </View>

      <View style={themeButton}>
        <ButtonText
          leftSlot={(color) => {
            return isThemeLight ? (
              <SunIcon fill={color} width={24} height={24} />
            ) : (
              <MoonIcon fill={color} width={24} height={24} />
            )
          }}
          text={isThemeLight ? t('lightTheme') : t('nightTheme')}
          onPress={toggleTheme}
          size="large"
        />
      </View>
    </View>
  )
}
