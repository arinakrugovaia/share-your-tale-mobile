import { useSignInSchema } from '@features/auth/sign-in/model/use-sign-in-schema'
import { z } from 'zod'

export type SignInFormValues = z.infer<
  ReturnType<typeof useSignInSchema>['signInSchema']
>
