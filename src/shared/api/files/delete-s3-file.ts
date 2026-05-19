import { FileCategory } from '@shared/api/files/types'
import { apiClient } from '@shared/api'

export const deleteS3File = async (
  fileKey: string,
  fileCategory: FileCategory,
) => {
  await apiClient.delete('/v1/aws/delete-s3-file', {
    data: {
      fileKey,
      fileCategory,
    },
  })
}
