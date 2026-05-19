import { UploadFile } from './types'

export const uploadToS3 = async (file: UploadFile, signedUrl: string) => {
  const blob = await fetch(file.uri).then((r) => r.blob())

  const url = new URL(signedUrl)
  const contentType = url.searchParams.get('Content-Type') ?? 'image/jpeg'

  const res = await fetch(signedUrl, {
    method: 'PUT',
    body: blob,
    headers: {
      'Content-Type': contentType,
    },
  })

  if (!res.ok) {
    throw new Error('S3 upload failed')
  }

  return signedUrl.split('?')[0]
}
