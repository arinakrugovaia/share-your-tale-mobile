import { FileCategory } from './types'
import { apiClient } from '../client'

export const deleteS3File = async (
  fileKey: string,
  fileCategory: FileCategory,
) => {
  await apiClient.delete('/v1/aws/delete-s3-file', {
    params: {
      fileKey,
      fileCategory,
    },
  })
}
