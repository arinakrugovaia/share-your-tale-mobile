import { ROUTES } from '@shared/navigation/routes'
import { NavigatorScreenParams } from '@react-navigation/core'

export type UnauthorizedStackParamsList = {
  [ROUTES.UNAUTHORIZED.ON_BOARDING]: undefined
  [ROUTES.UNAUTHORIZED.SIGN_IN]: undefined
  [ROUTES.UNAUTHORIZED.SIGN_UP]: undefined
}

export type BottomTabParamsList = {
  [ROUTES.AUTHORIZED.MAIN]: undefined
  [ROUTES.AUTHORIZED.FAVORITES]: undefined
  [ROUTES.AUTHORIZED.MY_POSTS]: undefined
}

export type AuthorizedStackParamsList = {
  [ROUTES.AUTHORIZED.BOTTOM_TAB]: undefined
  [ROUTES.AUTHORIZED.MAIN]: undefined
  [ROUTES.AUTHORIZED.FAVORITES]: undefined
  [ROUTES.AUTHORIZED.MY_POSTS]: undefined

  [ROUTES.AUTHORIZED.EDIT_PROFILE]: undefined
  [ROUTES.AUTHORIZED.CREATE_POST]: undefined
  [ROUTES.AUTHORIZED.POST_DETAILS]: { postId: string }
}

export type AuthorizedDrawerParamsList = {
  [ROUTES.AUTHORIZED.ROOT]: NavigatorScreenParams<AuthorizedStackParamsList>
}
