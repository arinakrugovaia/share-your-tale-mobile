import { EditProfileFormValues } from '../types/types'
import { EditProfileRequest } from '@shared/libs/apollo/__generated__/schema-types'

export const mapEditDataToInput = (
  data: EditProfileFormValues,
): EditProfileRequest => {
  return {
    email: data.email,

    avatarUrl: data.avatarUrl || null,
    birthDate: data.birthDate || null,
    country: data.country || null,
    firstName: data.firstName || null,
    middleName: data.middleName || null,
    lastName: data.lastName || null,
    phone: data.phone || null,
    gender: data.gender || null,
  }
}
