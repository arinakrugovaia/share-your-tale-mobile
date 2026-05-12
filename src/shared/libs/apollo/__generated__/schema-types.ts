export type CreatePostRequest = {
  description: string
  mediaUrl: string
  title: string
}

export type EditPostRequest = {
  description?: string | null | undefined
  /** post id */
  id: string
  mediaUrl?: string | null | undefined
  title?: string | null | undefined
}

export type EditProfileRequest = {
  avatarUrl?: string | null | undefined
  /** ex. 1996-09-23 */
  birthDate?: string | null | undefined
  country?: string | null | undefined
  email: string
  firstName?: string | null | undefined
  gender?: GenderType | null | undefined
  lastName?: string | null | undefined
  middleName?: string | null | undefined
  phone?: string | null | undefined
}

export type FindFavouritePostsRequest = {
  afterCursor?: string | null | undefined
  limit?: number | null | undefined
}

export type FindMyPostsRequest = {
  afterCursor?: string | null | undefined
  limit?: number | null | undefined
}

export type FindPostsRequest = {
  afterCursor?: string | null | undefined
  limit?: number | null | undefined
  type: PostFilterType
}

export type GenderType = 'FEMALE' | 'MALE'

export type PostFilterType = 'NEW' | 'TOP'

export type PostIdRequest = {
  /** post id */
  id: string
}

export type SignInRequest = {
  email: string
  password: string
}

export type SignUpRequest = {
  email: string
  password: string
  passwordConfirm: string
}
