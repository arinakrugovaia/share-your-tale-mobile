import { createDrawerNavigator } from '@react-navigation/drawer'
import { AuthorizedDrawerParamsList, ROUTES } from '@shared/navigation'
import { AppDrawer } from '@shared/ui/drawer'
import { Authorized } from './authorized'
import { useLogout } from '@features/auth'

const Drawer = createDrawerNavigator<AuthorizedDrawerParamsList>()

export function AuthorizedDrawer() {
  const { logout } = useLogout()

  return (
    <Drawer.Navigator
      screenOptions={{ headerShown: false, drawerType: 'front' }}
      drawerContent={(props) => <AppDrawer {...props} onLogout={logout} />}
    >
      <Drawer.Screen name={ROUTES.AUTHORIZED.ROOT} component={Authorized} />
    </Drawer.Navigator>
  )
}
