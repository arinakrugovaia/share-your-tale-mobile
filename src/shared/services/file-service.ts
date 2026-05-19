import {
  deleteS3File,
  FileCategory,
  getSignedUrl,
  UploadFile,
  uploadToS3,
} from '@shared/api/files'

class FileService {
  uploadFile = async (file: UploadFile, fileCategory: FileCategory) => {
    const signedUrl = await getSignedUrl(file.name, fileCategory)

    const mediaUrl = await uploadToS3(file, signedUrl)

    return mediaUrl
  }

  deleteFile = async (fileKey: string, fileCategory: FileCategory) => {
    await deleteS3File(fileKey, fileCategory)
  }
}

export const fileService = new FileService()
