import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { UseFormGetValues, UseFormSetValue } from 'react-hook-form'
import { fileService, mediaService } from '@shared/services'
import { FILE_CATEGORY, UploadFile } from '@shared/api/files'
import { EditProfileFormValues } from '../types/types'

type UseAvatarUploadProps = {
  getValues: UseFormGetValues<EditProfileFormValues>
  setValue: UseFormSetValue<EditProfileFormValues>
}

export const useAvatarUpload = ({
  getValues,
  setValue,
}: UseAvatarUploadProps) => {
  const { t } = useTranslation('profile')
  const [avatarPreview, setAvatarPreview] = useState<string>()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const openAvatarModal = () => {
    setError(null)
    setIsModalOpen(true)
  }
  const closeAvatarModal = () => setIsModalOpen(false)

  const avatarUri = avatarPreview || getValues('avatarUrl') || undefined

  const uploadAvatar = async (file: UploadFile) => {
    setIsUploading(true)
    setError(null)

    const previousAvatar = getValues('avatarUrl')

    try {
      setAvatarPreview(file.uri)
      const uploadedUrl = await fileService.uploadFile(
        file,
        FILE_CATEGORY.AVATARS,
      )

      setValue('avatarUrl', uploadedUrl, {
        shouldDirty: true,
        shouldValidate: true,
      })

      setAvatarPreview(uploadedUrl)

      if (previousAvatar) {
        try {
          await fileService.deleteFile(previousAvatar, FILE_CATEGORY.AVATARS)
        } catch (error) {
          setError(
            error instanceof Error ? error.message : t('avatarDeleteError'),
          )
        }
      }

      closeAvatarModal()
    } catch (error) {
      setAvatarPreview(previousAvatar)
      setError(error instanceof Error ? error.message : t('avatarUploadError'))
    } finally {
      setIsUploading(false)
    }
  }

  const handleTakePhoto = async () => {
    try {
      const file = await mediaService.takeAvatarPhoto()
      await uploadAvatar(file)
    } catch (error) {
      setError(error instanceof Error ? error.message : t('avatarUploadError'))
    }
  }

  const handleChooseLibrary = async () => {
    try {
      const file = await mediaService.pickAvatar()
      await uploadAvatar(file)
    } catch (error) {
      setError(error instanceof Error ? error.message : t('avatarUploadError'))
    }
  }

  const handleDeleteAvatar = async () => {
    setIsUploading(true)
    setError(null)

    try {
      const current = getValues('avatarUrl')
      if (current) {
        await fileService.deleteFile(current, FILE_CATEGORY.AVATARS)
      }

      setValue('avatarUrl', '', {
        shouldDirty: true,
        shouldValidate: true,
      })

      setAvatarPreview(undefined)
      closeAvatarModal()
    } catch (error) {
      setError(error instanceof Error ? error.message : t('avatarDeleteError'))
    } finally {
      setIsUploading(false)
    }
  }

  return {
    avatarUri,
    isUploading,
    isAvatarModalOpen: isModalOpen,
    error,

    openAvatarModal,
    closeAvatarModal,

    deleteAvatar: handleDeleteAvatar,
    chooseFromLibrary: handleChooseLibrary,
    takePhoto: handleTakePhoto,
  }
}
