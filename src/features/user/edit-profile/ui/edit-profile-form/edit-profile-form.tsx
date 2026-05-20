import { useState } from 'react'
import { Pressable, View } from 'react-native'
import {
  Control,
  Controller,
  FieldErrors,
  UseFormClearErrors,
  UseFormGetValues,
  UseFormSetValue,
} from 'react-hook-form'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useTranslation } from 'react-i18next'
import { useAppTheme } from '@shared/libs/theme'
import { GenderType } from '@shared/libs/apollo/__generated__/schema-types'
import { USER_GENDER, USER_GENDER_LABELS } from '@entities/user'
import { EditProfileFormValues } from '../../types/types'
import { AppText } from '@shared/ui/text/app-text'
import { InputDefault } from '@shared/ui/form/input/input-default'
import { RadioGroup } from '@shared/ui/form/radio/radio-group'
import { RadioDefault } from '@shared/ui/form/radio/radio-default'
import { DatePickerModal } from '../date-picker-modal'
import { AvatarPicker } from '@shared/ui/avatar/avatar-picker'
import { EditAvatarModal } from '../edit-avatar-modal'
import { useAvatarUpload } from '../../model/use-avatar-upload'
import { getStyles } from './edit-profile-form.styles'

type EditProfileFormProps = {
  control: Control<EditProfileFormValues>
  errors: FieldErrors<EditProfileFormValues>
  clearErrors: UseFormClearErrors<EditProfileFormValues>
  getValues: UseFormGetValues<EditProfileFormValues>
  setValue: UseFormSetValue<EditProfileFormValues>
}

export function EditProfileForm({
  control,
  errors,
  clearErrors,
  getValues,
  setValue,
}: EditProfileFormProps) {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)

  const { t } = useTranslation('profile')
  const { theme } = useAppTheme()
  const insets = useSafeAreaInsets()
  const { root, fieldGroup, radioGroup } = getStyles({ insets })

  const {
    avatarUri,
    openAvatarModal,
    closeAvatarModal,
    isAvatarModalOpen,
    takePhoto,
    deleteAvatar,
    chooseFromLibrary,
    error,
  } = useAvatarUpload({
    getValues,
    setValue,
  })

  return (
    <View style={root}>
      <View style={fieldGroup}>
        <AvatarPicker uri={avatarUri} onPress={openAvatarModal} />
        {error && (
          <AppText
            text={error}
            variant="p2Medium16_22"
            color={theme.color.text.negative}
          />
        )}
      </View>

      <View style={fieldGroup}>
        <AppText
          text={t('personalInfo')}
          variant="p1Medium18_24"
          color={theme.color.text.primary}
        />
        <Controller
          name="firstName"
          control={control}
          render={({ field }) => (
            <InputDefault
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(text) => {
                clearErrors('root')
                field.onChange(text)
              }}
              error={!!errors.firstName?.message}
              helperText={errors.firstName?.message}
              label={t('firstName')}
              placeholder={t('firstNamePlaceholder')}
            />
          )}
        />
        <Controller
          name="middleName"
          control={control}
          render={({ field }) => (
            <InputDefault
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(text) => {
                clearErrors('root')
                field.onChange(text)
              }}
              error={!!errors.middleName?.message}
              helperText={errors.middleName?.message}
              label={t('middleName')}
              placeholder={t('middleNamePlaceholder')}
            />
          )}
        />
        <Controller
          name="lastName"
          control={control}
          render={({ field }) => (
            <InputDefault
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(text) => {
                clearErrors('root')
                field.onChange(text)
              }}
              error={!!errors.lastName?.message}
              helperText={errors.lastName?.message}
              label={t('lastName')}
              placeholder={t('lastNamePlaceholder')}
            />
          )}
        />
      </View>

      <View style={fieldGroup}>
        <AppText
          text={t('gender')}
          variant="p1Medium18_24"
          color={theme.color.text.primary}
        />
        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <RadioGroup
              style={radioGroup}
              items={Object.values(USER_GENDER)}
              value={field.value}
              onChange={field.onChange}
              renderItem={(item, { onChange }) => (
                <RadioDefault
                  key={item}
                  value={item}
                  selectedValue={field.value}
                  onChange={onChange}
                  label={USER_GENDER_LABELS[item as GenderType]}
                />
              )}
            />
          )}
        />
      </View>

      <View style={fieldGroup}>
        <AppText
          text={t('dateOfBirth')}
          variant="p1Medium18_24"
          color={theme.color.text.primary}
        />

        <Controller
          name="birthDate"
          control={control}
          render={({ field }) => (
            <>
              <Pressable onPress={() => setIsDatePickerOpen(true)}>
                <InputDefault
                  value={field.value}
                  label={t('birthday')}
                  placeholder={t('birthdayPlaceholder')}
                  editable={false}
                  pointerEvents="none"
                />
              </Pressable>
              <DatePickerModal
                visible={isDatePickerOpen}
                value={field.value}
                onConfirm={(date) => {
                  field.onChange(date)
                  setIsDatePickerOpen(false)
                }}
                onCancel={() => setIsDatePickerOpen(false)}
              />
            </>
          )}
        />
      </View>

      <View style={fieldGroup}>
        <AppText
          text={t('accountInfo')}
          variant="p1Medium18_24"
          color={theme.color.text.primary}
        />

        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <InputDefault
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(text) => {
                clearErrors('root')
                field.onChange(text)
              }}
              error={!!errors.email?.message}
              helperText={errors.email?.message}
              label={t('email')}
              placeholder={t('emailPlaceholder')}
            />
          )}
        />
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <InputDefault
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(text) => {
                clearErrors('root')
                field.onChange(text)
              }}
              error={!!errors.phone?.message}
              helperText={errors.phone?.message}
              label={t('phone')}
              placeholder={t('phonePlaceholder')}
            />
          )}
        />
        <Controller
          name="country"
          control={control}
          render={({ field }) => (
            <InputDefault
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(text) => {
                clearErrors('root')
                field.onChange(text)
              }}
              error={!!errors.country?.message}
              helperText={errors.country?.message}
              label={t('country')}
              placeholder={t('countryPlaceholder')}
            />
          )}
        />
      </View>

      {errors.root?.message && (
        <AppText
          text={errors.root?.message}
          variant="p5Regular16_22"
          color={theme.color.text.negative}
        />
      )}

      <EditAvatarModal
        visible={isAvatarModalOpen}
        onTakePhoto={takePhoto}
        onChooseLibrary={chooseFromLibrary}
        onDeletePhoto={deleteAvatar}
        onCancel={closeAvatarModal}
      />
    </View>
  )
}
