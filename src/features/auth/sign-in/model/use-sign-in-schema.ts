import { useTranslation } from 'react-i18next'
import { z } from 'zod'

export const useSignInSchema = () => {
  const { t } = useTranslation('auth')

  const signInSchema = z.object({
    email: z.email(t('invalidEmail')).min(1, t('emailRequired')),
    password: z.string().min(1, t('passwordRequired')).min(8, t('passwordMin')),
  })

  return { signInSchema }
}
