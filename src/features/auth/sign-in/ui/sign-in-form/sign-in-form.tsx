import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAppTheme } from '@shared/libs/theme'
import { InputEmail } from '@shared/ui/form/input/input-email'
import { InputPassword } from '@shared/ui/form/input/input-password'
import { AppText } from '@shared/ui/text/app-text'
import { ButtonText } from '@shared/ui/button/button-text'
import { ButtonDefault } from '@shared/ui/button/button-default'
import { SignInFormValues } from '../../types/types'
import { useSignInSchema } from '../../model/use-sign-in-schema'
import { getStyles } from './sign-in-form.styles'

type SignInFormProps = {
  onSubmit: (data: SignInFormValues) => Promise<void>
  onRegisterPress: () => void
}

export function SignInForm({ onSubmit, onRegisterPress }: SignInFormProps) {
  const { t } = useTranslation('auth')
  const { theme } = useAppTheme()
  const { signInSchema } = useSignInSchema()
  const { root, fields, registerContainer } = getStyles()

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { isValid, isSubmitting, errors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onTouched',
  })

  const submit = async (data: SignInFormValues) => {
    try {
      await onSubmit(data)
    } catch (error) {
      setError('root', {
        message: error instanceof Error ? error.message : t('unknownError'),
      })
    }
  }

  return (
    <View style={root}>
      <View style={fields}>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <InputEmail
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(text) => {
                clearErrors('root')
                field.onChange(text)
              }}
              error={!!errors.email?.message}
              helperText={errors.email?.message}
              placeholder={t('emailPlaceholder')}
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <InputPassword
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(text) => {
                clearErrors('root')
                field.onChange(text)
              }}
              error={!!errors.password?.message}
              helperText={errors.password?.message}
              placeholder={t('passwordPlaceholder')}
            />
          )}
        />

        {errors.root?.message && (
          <AppText
            text={errors.root?.message}
            variant="p5Regular16_22"
            color={theme.color.text.negative}
          />
        )}
      </View>

      <View>
        <View style={registerContainer}>
          <AppText text={t('noAccount')} variant="p5Regular16_22" />
          <ButtonText
            text={t('register')}
            onPress={onRegisterPress}
            variant="accent"
            underlined
          />
        </View>

        <ButtonDefault
          disabled={!isValid}
          loading={isSubmitting}
          text={t('continue')}
          onPress={handleSubmit(submit)}
          size="large"
        />
      </View>
    </View>
  )
}
