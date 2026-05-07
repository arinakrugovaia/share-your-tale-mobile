import { NavigationContainer } from '@react-navigation/native'
import { AuthorizedDrawer, Unauthorized } from './stacks'

export function RootNavigator() {
  const isAuth = true

  return (
    <NavigationContainer>
      {isAuth ? <AuthorizedDrawer /> : <Unauthorized />}
    </NavigationContainer>
  )
}
