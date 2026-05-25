import { GenderType } from '@shared/libs/apollo/__generated__/schema-types'

export const USER_GENDER: Record<GenderType, GenderType> = {
  MALE: 'MALE',
  FEMALE: 'FEMALE',
} as const

export const USER_GENDER_LABELS: Record<GenderType, string> = {
  MALE: 'Male',
  FEMALE: 'Female',
}
