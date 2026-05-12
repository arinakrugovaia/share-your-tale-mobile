import { useTranslation } from 'react-i18next'
import { z } from 'zod'

export const useSignInSchema = () => {
  const { t } = useTranslation('auth')

  const signInSchema = z.object({
    email: z.email(t('invalidEmail')).min(1, t('emailRequired')),
    password: z
      .string()
      .min(5, t('passwordMin'))
      .regex(/[a-z]/, t('passwordLowercase'))
      .regex(/[A-Z]/, t('passwordUppercase'))
      .regex(/[^a-zA-Z0-9]/, t('passwordSymbol')),
  })

  return { signInSchema }
}
