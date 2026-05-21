import { useEffect } from 'react'
import { ScrollView } from 'react-native'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { EditProfileScreenProps } from '@shared/navigation'
import { zodResolver } from '@hookform/resolvers/zod'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { KeyboardAvoidingViewLayout } from '@shared/ui/layout/keyboard-avoiding-view-layout'
import { HeaderBack } from '@shared/ui/header/header-back'
import { ButtonText } from '@shared/ui/button/button-text'
import { useCurrentUser, USER_GENDER } from '@entities/user'
import {
  EditProfileForm,
  EditProfileFormValues,
  mapEditDataToInput,
  useAvatarUpload,
  useEditProfile,
  useEditProfileSchema,
} from '@features/user/edit-profile'
import { fileService } from '@shared/services'
import { FILE_CATEGORY } from '@shared/api/files'
import { getStyles } from './edit-profile-screen.styles'

export function EditProfileScreen({ navigation }: EditProfileScreenProps) {
  const { t } = useTranslation(['common', 'profile'])
  const { container } = getStyles()

  const { editProfileSchema } = useEditProfileSchema()

  const { editProfile } = useEditProfile()
  const { currentUser } = useCurrentUser()

  const form = useForm({
    resolver: zodResolver(editProfileSchema),
    mode: 'onTouched',
  })

  useEffect(() => {
    if (!currentUser) return

    form.reset({
      avatarUrl: currentUser.avatarUrl ?? undefined,
      birthDate: currentUser.birthDate ?? undefined,
      email: currentUser.email,
      country: currentUser.country ?? undefined,
      firstName: currentUser.firstName ?? undefined,
      middleName: currentUser.middleName ?? undefined,
      lastName: currentUser.lastName ?? undefined,
      gender:
        currentUser.gender === USER_GENDER.MALE ||
        currentUser.gender === USER_GENDER.FEMALE
          ? currentUser.gender
          : undefined,
      phone: currentUser.phone ?? undefined,
    })
  }, [form, currentUser])

  const {
    selectedAvatarFile,
    avatarError,
    isAvatarModalOpen,
    openAvatarModal,
    closeAvatarModal,
    takePhoto,
    chooseLibrary,
    deletePhoto,
  } = useAvatarUpload({ setValue: form.setValue })

  const avatarUrl = form.watch('avatarUrl')

  const handleEditProfile = form.handleSubmit(
    async (data: EditProfileFormValues) => {
      try {
        const initialAvatarUrl = currentUser?.avatarUrl
        let avatarUrl = data.avatarUrl

        if (selectedAvatarFile) {
          avatarUrl = await fileService.uploadFile(
            selectedAvatarFile,
            FILE_CATEGORY.AVATARS,
          )
        }

        await editProfile(mapEditDataToInput({ ...data, avatarUrl }))

        if (initialAvatarUrl && initialAvatarUrl !== avatarUrl) {
          await fileService.deleteFile(initialAvatarUrl, FILE_CATEGORY.AVATARS)
        }

        navigation.goBack()
      } catch (error) {
        form.setError('root', {
          message: error instanceof Error ? error.message : t('somethingWrong'),
        })
      }
    },
  )

  return (
    <BaseLayout
      header={
        <HeaderBack
          title={t('profile:title')}
          onGoBack={() => navigation.goBack()}
          rightComponent={
            <ButtonText
              text={t('profile:done')}
              onPress={handleEditProfile}
              variant="accent"
              underlined
            />
          }
        />
      }
    >
      <KeyboardAvoidingViewLayout>
        <ScrollView
          contentContainerStyle={container}
          keyboardShouldPersistTaps="handled"
        >
          <EditProfileForm
            avatarUrl={avatarUrl}
            control={form.control}
            errors={form.formState.errors}
            clearErrors={form.clearErrors}
            avatarError={avatarError}
            isAvatarModalOpen={isAvatarModalOpen}
            closeAvatarModal={closeAvatarModal}
            openAvatarModal={openAvatarModal}
            takePhoto={takePhoto}
            chooseLibrary={chooseLibrary}
            deletePhoto={deletePhoto}
          />
        </ScrollView>
      </KeyboardAvoidingViewLayout>
    </BaseLayout>
  )
}
