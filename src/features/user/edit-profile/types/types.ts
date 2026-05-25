import { z } from 'zod'
import { useEditProfileSchema } from '../model/use-edit-profile-schema'

export type EditProfileFormValues = z.infer<
  ReturnType<typeof useEditProfileSchema>['editProfileSchema']
>
