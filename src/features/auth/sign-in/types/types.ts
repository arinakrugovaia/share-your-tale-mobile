import { z } from 'zod'
import { useSignInSchema } from '../model/use-sign-in-schema'

export type SignInFormValues = z.infer<
  ReturnType<typeof useSignInSchema>['signInSchema']
>
