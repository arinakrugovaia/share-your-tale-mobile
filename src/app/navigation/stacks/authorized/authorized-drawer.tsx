import { createDrawerNavigator } from '@react-navigation/drawer'
import { AuthorizedDrawerParamsList, ROUTES } from '@shared/navigation'
import { AppDrawer } from '@shared/ui/drawer'
import { authService } from '@shared/services'
import { Authorized } from './authorized'

const Drawer = createDrawerNavigator<AuthorizedDrawerParamsList>()

export function AuthorizedDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{ headerShown: false, drawerType: 'front' }}
      drawerContent={(props) => (
        <AppDrawer {...props} onLogout={authService.logout} />
      )}
    >
      <Drawer.Screen name={ROUTES.AUTHORIZED.ROOT} component={Authorized} />
    </Drawer.Navigator>
  )
}
