import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { UseFormSetValue } from 'react-hook-form'
import { mediaService } from '@shared/services'
import { UploadFile } from '@shared/api/files'
import { EditProfileFormValues } from '../types/types'

type UseAvatarUploadProps = {
  setValue: UseFormSetValue<EditProfileFormValues>
}

export const useAvatarUpload = ({ setValue }: UseAvatarUploadProps) => {
  const { t } = useTranslation('profile')

  const [selectedAvatarFile, setSelectedAvatarFile] = useState<UploadFile>()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const openAvatarModal = () => setIsModalOpen(true)
  const closeAvatarModal = () => setIsModalOpen(false)

  const setNewAvatar = (file: UploadFile) => {
    setError(null)
    setSelectedAvatarFile(file)

    const previewUri = file.uri.startsWith('file://')
      ? file.uri
      : `file://${file.uri}`

    setValue('avatarUrl', previewUri, {
      shouldDirty: true,
      shouldValidate: true,
    })
    closeAvatarModal()
  }

  const handleTakePhoto = async () => {
    try {
      const file = await mediaService.takeAvatarPhoto()
      setNewAvatar(file)
    } catch (error) {
      setError(error instanceof Error ? error.message : t('avatarUploadError'))
    }
  }

  const handleChooseLibrary = async () => {
    try {
      const file = await mediaService.pickAvatar()
      setNewAvatar(file)
    } catch (error) {
      setError(error instanceof Error ? error.message : t('avatarUploadError'))
    }
  }

  const handleDeletePhoto = () => {
    setSelectedAvatarFile(undefined)

    setValue('avatarUrl', undefined, {
      shouldDirty: true,
      shouldValidate: true,
    })
    closeAvatarModal()
  }

  return {
    selectedAvatarFile,
    avatarError: error,

    isAvatarModalOpen: isModalOpen,
    openAvatarModal,
    closeAvatarModal,

    takePhoto: handleTakePhoto,
    chooseLibrary: handleChooseLibrary,
    deletePhoto: handleDeletePhoto,
  }
}
