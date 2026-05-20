import ImagePicker from 'react-native-image-crop-picker'
import { UploadFile } from '@shared/api/files'

class MediaService {
  pickAvatar = async (): Promise<UploadFile> => {
    const image = await ImagePicker.openPicker({
      mediaType: 'photo',

      cropping: true,
      cropperCircleOverlay: true,

      width: 1000,
      height: 1000,

      compressImageQuality: 0.9,
      forceJpg: true,
    })

    return {
      uri: image.path,
      type: image.mime,
      name: `avatar-${Date.now()}.jpg`,
    }
  }

  takeAvatarPhoto = async (): Promise<UploadFile> => {
    const image = await ImagePicker.openCamera({
      mediaType: 'photo',

      cropping: true,
      cropperCircleOverlay: true,

      width: 1000,
      height: 1000,

      compressImageQuality: 0.9,
      forceJpg: true,
    })

    return {
      uri: image.path,
      type: image.mime,
      name: `avatar-${Date.now()}.jpg`,
    }
  }
}

export const mediaService = new MediaService()
