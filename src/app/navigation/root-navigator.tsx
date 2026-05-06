import { NavigationContainer } from '@react-navigation/native'
import { Authorized, Unauthorized } from './stacks'

export function RootNavigator() {
  const isAuth = false

  return (
    <NavigationContainer>
      {isAuth ? <Authorized /> : <Unauthorized />}
    </NavigationContainer>
  )
}
