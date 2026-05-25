import { z } from 'zod'
import { useTranslation } from 'react-i18next'

export const useEditProfileSchema = () => {
  const { t } = useTranslation('profile')

  const editProfileSchema = z.object({
    avatarUrl: z.string().optional(),
    birthDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .optional(),
    email: z.email(t('invalidEmail')).min(1, t('emailRequired')),
    country: z.string().trim().max(30).optional(),
    firstName: z.string().trim().max(30).optional(),
    middleName: z.string().trim().max(30).optional(),
    lastName: z.string().trim().max(30).optional(),
    gender: z.enum(['MALE', 'FEMALE']).optional(),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9\s()-]{7,20}$/, 'Invalid phone number')
      .optional(),
  })

  return { editProfileSchema }
}
