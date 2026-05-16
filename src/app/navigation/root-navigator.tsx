import { NavigationContainer } from '@react-navigation/native'
import { AuthorizedDrawer, Unauthorized } from './stacks'
import { useAuth } from '@entities/auth'

export function RootNavigator() {
  const { isAuth } = useAuth()

  return (
    <NavigationContainer>
      {isAuth ? <AuthorizedDrawer /> : <Unauthorized />}
    </NavigationContainer>
  )
}
