import { ScrollView, View } from 'react-native'
import { ROUTES, SignInScreenProps } from '@shared/navigation'
import { useTranslation } from 'react-i18next'
import { useAppTheme } from '@shared/libs/theme'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { SafeAreaLayout } from '@shared/ui/layout/safe-area-layout'
import { KeyboardAvoidingViewLayout } from '@shared/ui/layout/keyboard-avoiding-view-layout'
import { SignInForm, useSignIn } from '@features/auth'
import { AppText } from '@shared/ui/text/app-text'
import { getStyles } from './sign-in-screen.styles'

export function SignInScreen({ navigation }: SignInScreenProps) {
  const { t } = useTranslation('auth')
  const { theme } = useAppTheme()
  const { signIn } = useSignIn()
  const { root, header } = getStyles()

  return (
    <BaseLayout>
      <SafeAreaLayout edges={['top', 'bottom']} containerStyle={root}>
        <KeyboardAvoidingViewLayout>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={header}>
              <AppText
                text={t('login')}
                variant="h2Medium32_36"
                color={theme.color.text.positive}
              />
              <AppText text={t('communicate')} variant="p5Regular16_22" />
            </View>

            <SignInForm
              onSubmit={({ email, password }) => signIn(email, password)}
              onRegisterPress={() =>
                navigation.navigate(ROUTES.UNAUTHORIZED.SIGN_UP)
              }
            />
          </ScrollView>
        </KeyboardAvoidingViewLayout>
      </SafeAreaLayout>
    </BaseLayout>
  )
}
