import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Controller, useForm } from 'react-hook-form'
import { CombinedGraphQLErrors } from '@apollo/client/errors'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAppTheme } from '@shared/libs/theme'
import { InputEmail } from '@shared/ui/form/input/input-email'
import { InputPassword } from '@shared/ui/form/input/input-password'
import { AppText } from '@shared/ui/text/app-text'
import { ButtonText } from '@shared/ui/button/button-text'
import { ButtonDefault } from '@shared/ui/button/button-default'
import { SignUpFormValues } from '../../types/types'
import { useSignUpSchema } from '../../model/use-sign-up-schema'
import { getStyles } from './sign-up-form.styles'

type SignUpFormProps = {
  onSubmit: (data: SignUpFormValues) => Promise<void>
  onLoginPress: () => void
}

export function SignUpForm({ onSubmit, onLoginPress }: SignUpFormProps) {
  const { t } = useTranslation('auth')
  const { theme } = useAppTheme()
  const { signUpSchema } = useSignUpSchema()
  const { root, fields, loginContainer } = getStyles()

  const {
    control,
    handleSubmit,
    clearErrors,
    setError,
    formState: { isValid, isSubmitting, errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: '',
      password: '',
      passwordConfirm: '',
    },
    mode: 'onTouched',
  })

  const submit = async (data: SignUpFormValues) => {
    try {
      await onSubmit(data)
    } catch (error) {
      if (CombinedGraphQLErrors.is(error)) {
        setError('root', {
          message: t('invalidInput'),
        })
      } else {
        setError('root', {
          message: error instanceof Error ? error.message : t('unknownError'),
        })
      }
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

        <Controller
          name="passwordConfirm"
          control={control}
          render={({ field }) => (
            <InputPassword
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(text) => {
                clearErrors('root')
                field.onChange(text)
              }}
              isConfirm
              error={!!errors.passwordConfirm?.message}
              helperText={errors.passwordConfirm?.message}
              placeholder={t('confirmPasswordPlaceholder')}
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
        <View style={loginContainer}>
          <AppText text={t('alreadyHaveAccount')} variant="p5Regular16_22" />
          <ButtonText
            text={t('login')}
            onPress={onLoginPress}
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
