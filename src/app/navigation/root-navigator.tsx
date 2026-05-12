import { NavigationContainer } from '@react-navigation/native'
import { AuthorizedDrawer, Unauthorized } from './stacks'
import { useAuth } from '@app/providers'

export function RootNavigator() {
  const { isAuth } = useAuth()

  return (
    <NavigationContainer>
      {isAuth ? <AuthorizedDrawer /> : <Unauthorized />}
    </NavigationContainer>
  )
}
