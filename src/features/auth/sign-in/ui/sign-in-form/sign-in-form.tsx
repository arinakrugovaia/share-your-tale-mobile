import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InputEmail } from '@shared/ui/form/input/input-email'
import { InputPassword } from '@shared/ui/form/input/input-password'
import { AppText } from '@shared/ui/text/app-text'
import { ButtonText } from '@shared/ui/button/button-text'
import { ButtonDefault } from '@shared/ui/button/button-default'
import { SignInFormValues, useSignInSchema } from '@features/auth'
import { getStyles } from './sign-in-form.styles'

type SignInFormProps = {
  onSubmit: (data: SignInFormValues) => Promise<void>
  onRegisterPress: () => void
}

export function SignInForm({ onSubmit, onRegisterPress }: SignInFormProps) {
  const { t } = useTranslation('auth')
  const { signInSchema } = useSignInSchema()
  const { root, fields, registerContainer } = getStyles()

  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting, errors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onTouched',
  })

  return (
    <View style={root}>
      <View style={fields}>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <InputEmail
              {...field}
              onChangeText={field.onChange}
              error={!!errors.email?.message}
              helperText={errors.email?.message}
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <InputPassword
              {...field}
              onChangeText={field.onChange}
              error={!!errors.password?.message}
              helperText={errors.password?.message}
            />
          )}
        />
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
          onPress={handleSubmit(onSubmit)}
          size="large"
        />
      </View>
    </View>
  )
}
