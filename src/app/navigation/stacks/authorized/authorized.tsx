import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { AuthorizedStackParamsList, ROUTES } from '@shared/navigation'
import { BottomTab } from './bottom-tab/bottom-tab'
import { EditProfileScreen } from '@screens/authorized/edit-profile'
import { CreatePostScreen } from '@screens/authorized/create-post'
import { PostDetailsScreen } from '@screens/authorized/post-details'
import { BASE_SCREEN_OPTIONS } from '../../config'

const Stack = createNativeStackNavigator<AuthorizedStackParamsList>()

export function Authorized() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.AUTHORIZED.BOTTOM_TAB}
      screenOptions={BASE_SCREEN_OPTIONS}
    >
      <Stack.Screen name={ROUTES.AUTHORIZED.BOTTOM_TAB} component={BottomTab} />
      <Stack.Screen
        name={ROUTES.AUTHORIZED.EDIT_PROFILE}
        component={EditProfileScreen}
      />
      <Stack.Screen
        name={ROUTES.AUTHORIZED.CREATE_POST}
        component={CreatePostScreen}
      />
      <Stack.Screen
        name={ROUTES.AUTHORIZED.POST_DETAILS}
        component={PostDetailsScreen}
      />
    </Stack.Navigator>
  )
}
