import { z } from 'zod'
import { useSignUpSchema } from '@features/auth'

export type SignUpFormValues = z.infer<
  ReturnType<typeof useSignUpSchema>['signUpSchema']
>
