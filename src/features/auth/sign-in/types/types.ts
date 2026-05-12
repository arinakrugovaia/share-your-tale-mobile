import { useSignInSchema } from '@features/auth'
import { z } from 'zod'

export type SignInFormValues = z.infer<
  ReturnType<typeof useSignInSchema>['signInSchema']
>
