import { NavigationContainer } from '@react-navigation/native'
import { AuthorizedDrawer, Unauthorized } from './stacks'
import { useEffect } from 'react'
import { authService } from '@shared/services'
import { useReactiveVar } from '@apollo/client/react'
import { accessTokenVar } from '@shared/libs/apollo'

export function RootNavigator() {
  useEffect(() => {
    authService.getToken()
  }, [])

  const isAuth = useReactiveVar(accessTokenVar)

  return (
    <NavigationContainer>
      {isAuth ? <AuthorizedDrawer /> : <Unauthorized />}
    </NavigationContainer>
  )
}
