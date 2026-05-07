import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { ROUTES, UnauthorizedStackParamsList } from '@shared/navigation'
import { OnBoardingScreen } from '@screens/unauthorized/on-boarding'
import { SignInScreen } from '@screens/unauthorized/sign-in'
import { SignUpScreen } from '@screens/unauthorized/sign-up'
import { BASE_SCREEN_OPTIONS } from '../../config'

const Stack = createNativeStackNavigator<UnauthorizedStackParamsList>()

export function Unauthorized() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.UNAUTHORIZED.ON_BOARDING}
      screenOptions={BASE_SCREEN_OPTIONS}
    >
      <Stack.Screen
        name={ROUTES.UNAUTHORIZED.ON_BOARDING}
        component={OnBoardingScreen}
      />
      <Stack.Screen
        name={ROUTES.UNAUTHORIZED.SIGN_IN}
        component={SignInScreen}
      />
      <Stack.Screen
        name={ROUTES.UNAUTHORIZED.SIGN_UP}
        component={SignUpScreen}
      />
    </Stack.Navigator>
  )
}
