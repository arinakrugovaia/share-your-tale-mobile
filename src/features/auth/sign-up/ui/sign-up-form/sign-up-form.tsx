import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { SignUpFormValues, useSignUpSchema } from '@features/auth'
import { InputEmail } from '@shared/ui/form/input/input-email'
import { InputPassword } from '@shared/ui/form/input/input-password'
import { AppText } from '@shared/ui/text/app-text'
import { ButtonText } from '@shared/ui/button/button-text'
import { ButtonDefault } from '@shared/ui/button/button-default'
import { getStyles } from './sign-up-form.styles'

type SignUpFormProps = {
  onSubmit: (data: SignUpFormValues) => Promise<void>
  onLoginPress: () => void
}

export function SignUpForm({ onSubmit, onLoginPress }: SignUpFormProps) {
  const { t } = useTranslation('auth')
  const { signUpSchema } = useSignUpSchema()
  const { root, fields, loginContainer } = getStyles()

  const {
    control,
    handleSubmit,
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

        <Controller
          name="passwordConfirm"
          control={control}
          render={({ field }) => (
            <InputPassword
              {...field}
              isConfirm
              onChangeText={field.onChange}
              error={!!errors.password?.message}
              helperText={errors.password?.message}
            />
          )}
        />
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
          onPress={handleSubmit(onSubmit)}
          size="large"
        />
      </View>
    </View>
  )
}
