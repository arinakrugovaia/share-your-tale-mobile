import { ScrollView, View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { ROUTES, SignUpScreenProps } from '@shared/navigation'
import { useAppTheme } from '@shared/libs/theme'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { SafeAreaLayout } from '@shared/ui/layout/safe-area-layout'
import { KeyboardAvoidingViewLayout } from '@shared/ui/layout/keyboard-avoiding-view-layout'
import { AppText } from '@shared/ui/text/app-text'
import { SignUpForm, useSignUp } from '@features/auth'
import { getStyles } from './sign-up-screen.styles'

export function SignUpScreen({ navigation }: SignUpScreenProps) {
  const { t } = useTranslation('auth')
  const { theme } = useAppTheme()
  const { signUp } = useSignUp()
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
                text={t('joinUs')}
                variant="h2Medium32_36"
                color={theme.color.text.positive}
              />
              <AppText text={t('communicate')} variant="p5Regular16_22" />
            </View>

            <SignUpForm
              onSubmit={({ email, password, passwordConfirm }) =>
                signUp(email, password, passwordConfirm)
              }
              onLoginPress={() =>
                navigation.replace(ROUTES.UNAUTHORIZED.SIGN_IN)
              }
            />
          </ScrollView>
        </KeyboardAvoidingViewLayout>
      </SafeAreaLayout>
    </BaseLayout>
  )
}
