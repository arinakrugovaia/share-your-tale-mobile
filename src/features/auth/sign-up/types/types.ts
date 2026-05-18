import { z } from 'zod'
import { useSignUpSchema } from '../model/use-sign-up-schema'

export type SignUpFormValues = z.infer<
  ReturnType<typeof useSignUpSchema>['signUpSchema']
>
