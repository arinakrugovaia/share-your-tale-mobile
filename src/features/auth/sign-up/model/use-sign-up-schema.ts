import { useTranslation } from 'react-i18next'
import { z } from 'zod'

export const useSignUpSchema = () => {
  const { t } = useTranslation('auth')

  const signUpSchema = z
    .object({
      email: z.email(t('invalidEmail')).min(1, t('emailRequired')),
      password: z
        .string()
        .min(1, t('passwordRequired'))
        .min(8, t('passwordMin'))
        .regex(/[a-z]/, t('passwordLowercase'))
        .regex(/[A-Z]/, t('passwordUppercase'))
        .regex(/[^a-zA-Z0-9]/, t('passwordSymbol')),
      passwordConfirm: z.string().min(1, t('confirmPasswordRequired')),
    })
    .refine(
      (data) => {
        if (!data.passwordConfirm) return true

        return data.password === data.passwordConfirm
      },
      {
        message: t('passwordMatch'),
        path: ['passwordConfirm'],
      },
    )

  return { signUpSchema }
}
