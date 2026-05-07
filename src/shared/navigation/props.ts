import { NativeStackScreenProps } from '@react-navigation/native-stack'
import {
  AuthorizedStackParamsList,
  UnauthorizedStackParamsList,
} from '@shared/navigation/params'
import { ROUTES } from '@shared/navigation/routes'

export type SignInScreenProps = NativeStackScreenProps<
  UnauthorizedStackParamsList,
  typeof ROUTES.UNAUTHORIZED.SIGN_IN
>

export type SignUpScreenProps = NativeStackScreenProps<
  UnauthorizedStackParamsList,
  typeof ROUTES.UNAUTHORIZED.SIGN_UP
>

export type OnBoardingScreenProps = NativeStackScreenProps<
  UnauthorizedStackParamsList,
  typeof ROUTES.UNAUTHORIZED.ON_BOARDING
>

export type AuthorizedScreenProps<T extends keyof AuthorizedStackParamsList> =
  NativeStackScreenProps<AuthorizedStackParamsList, T>

export type MainScreenProps = AuthorizedScreenProps<
  typeof ROUTES.AUTHORIZED.MAIN
>

export type FavoritesScreenProps = AuthorizedScreenProps<
  typeof ROUTES.AUTHORIZED.FAVORITES
>

export type MyPostsScreenProps = AuthorizedScreenProps<
  typeof ROUTES.AUTHORIZED.MY_POSTS
>

export type EditProfileScreenProps = AuthorizedScreenProps<
  typeof ROUTES.AUTHORIZED.EDIT_PROFILE
>

export type CreatePostScreenProps = AuthorizedScreenProps<
  typeof ROUTES.AUTHORIZED.CREATE_POST
>

export type PostDetailsScreenProps = AuthorizedScreenProps<
  typeof ROUTES.AUTHORIZED.POST_DETAILS
>
