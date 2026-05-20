import { useEffect } from 'react'
import { Alert, ScrollView } from 'react-native'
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
  useEditProfile,
  useEditProfileSchema,
} from '@features/user/edit-profile'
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

  const handleEditProfile = form.handleSubmit(
    async (data: EditProfileFormValues) => {
      try {
        console.log(data)
        await editProfile(data)

        navigation.goBack()
      } catch (error) {
        console.log(error)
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
            control={form.control}
            errors={form.formState.errors}
            clearErrors={form.clearErrors}
            getValues={form.getValues}
            setValue={form.setValue}
          />
        </ScrollView>
      </KeyboardAvoidingViewLayout>
    </BaseLayout>
  )
}
