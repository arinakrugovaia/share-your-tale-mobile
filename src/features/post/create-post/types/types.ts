import { z } from 'zod'
import { useCreatePostSchema } from '../model/use-create-post-schema'

export type CreatePostFormValues = z.infer<
  ReturnType<typeof useCreatePostSchema>['createPostSchema']
>
