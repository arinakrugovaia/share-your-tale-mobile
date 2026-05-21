import { useTranslation } from 'react-i18next'
import { z } from 'zod'

export const useCreatePostSchema = () => {
  const { t } = useTranslation('post')

  const createPostSchema = z.object({
    title: z
      .string()
      .min(1, t('titleRequired'))
      .min(5, t('titleTooShort'))
      .max(30, t('titleTooLong')),
    description: z
      .string()
      .min(1, t('postRequired'))
      .min(40, t('postTooShort'))
      .max(500, t('postTooLong')),
  })

  return { createPostSchema }
}
