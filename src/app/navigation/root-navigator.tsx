import { useEffect } from 'react'
import { LinkingOptions, NavigationContainer } from '@react-navigation/native'
import { AuthorizedDrawer, Unauthorized } from './stacks'
import { authService } from '@shared/services'
import { useReactiveVar } from '@apollo/client/react'
import { accessTokenVar } from '@shared/libs/apollo'
import { AuthorizedDrawerParamsList, ROUTES } from '@shared/navigation'

export const linking: LinkingOptions<AuthorizedDrawerParamsList> = {
  prefixes: ['shareyourtaleapp://'],

  config: {
    screens: {
      [ROUTES.AUTHORIZED.ROOT]: {
        screens: {
          [ROUTES.AUTHORIZED.POST_DETAILS]: 'post/:postId',
        },
      },
    },
  },
}

export function RootNavigator() {
  useEffect(() => {
    authService.getToken()
  }, [])

  const isAuth = useReactiveVar(accessTokenVar)

  return (
    <NavigationContainer linking={linking}>
      {isAuth ? <AuthorizedDrawer /> : <Unauthorized />}
    </NavigationContainer>
  )
}
