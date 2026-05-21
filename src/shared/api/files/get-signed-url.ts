import { apiClient } from '../client'
import { FileCategory } from './types'

export const getSignedUrl = async (
  fileName: string,
  fileCategory: FileCategory,
) => {
  const { data } = await apiClient.get('/v1/aws/signed-url', {
    params: {
      fileName,
      fileCategory,
    },
  })

  return data as string
}
