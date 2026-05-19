import { FILE_CATEGORY } from './constants'

export type FileCategory = (typeof FILE_CATEGORY)[keyof typeof FILE_CATEGORY]

export type UploadFile = {
  uri: string
  name: string
  type?: string
}
