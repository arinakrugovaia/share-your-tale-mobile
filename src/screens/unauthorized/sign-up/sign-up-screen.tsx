import { useState } from 'react'
import { ScrollView, View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { ROUTES, SignUpScreenProps } from '@shared/navigation'
import { useAuth } from '@app/providers'
import { useAppTheme } from '@shared/libs/theme'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { SafeAreaLayout } from '@shared/ui/layout/safe-area-layout'
import { KeyboardAvoidingViewLayout } from '@shared/ui/layout/keyboard-avoiding-view-layout'
import { AppText } from '@shared/ui/text/app-text'
import { SignUpForm, SignUpFormValues, useSignUp } from '@features/auth'
import { SignUpSuccess } from './sign-up-success/sign-up-success'
import { getStyles } from './sign-up-screen.styles'

export function SignUpScreen({ navigation }: SignUpScreenProps) {
  const [successData, setSuccessData] = useState<string | null>(null)

  const { signUp } = useSignUp()
  const { setToken } = useAuth()

  const { t } = useTranslation('auth')
  const { theme } = useAppTheme()
  const { root, header } = getStyles()

  const handleSubmit = async ({
    email,
    password,
    passwordConfirm,
  }: SignUpFormValues) => {
    const res = await signUp(email, password, passwordConfirm)
    if (res?.token) setSuccessData(res.token)
  }

  if (successData)
    return (
      <SignUpSuccess
        onContinuePress={() => {
          setToken(successData)
        }}
      />
    )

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
              onSubmit={handleSubmit}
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
