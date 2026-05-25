import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useTranslation } from 'react-i18next'
import { BottomTabParamsList, ROUTES } from '@shared/navigation'
import { useAppTheme } from '@shared/libs/theme'
import { MainScreen } from '@screens/authorized/bottom-tab/main'
import { FavoritesScreen } from '@screens/authorized/bottom-tab/favorites'
import { MyPostsScreen } from '@screens/authorized/bottom-tab/my-posts'
import { getBottomTabOptions } from './get-bottom-tab-options'
import { getBottomTabIcon } from './get-bottom-tab-icon'

const Tab = createBottomTabNavigator<BottomTabParamsList>()

export function BottomTab() {
  const { theme } = useAppTheme()
  const { t } = useTranslation('common')

  return (
    <Tab.Navigator
      initialRouteName={ROUTES.AUTHORIZED.MAIN}
      screenOptions={({ route }) => ({
        ...getBottomTabOptions(theme),
        tabBarIcon: ({ color, size }) =>
          getBottomTabIcon(route.name, color, size),
      })}
    >
      <Tab.Screen
        name={ROUTES.AUTHORIZED.MAIN}
        component={MainScreen}
        options={{
          tabBarLabel: t('tabMain'),
          title: t('tabMain'),
        }}
      />
      <Tab.Screen
        name={ROUTES.AUTHORIZED.FAVORITES}
        component={FavoritesScreen}
        options={{
          tabBarLabel: t('tabFavorites'),
          title: t('tabFavorites'),
        }}
      />
      <Tab.Screen
        name={ROUTES.AUTHORIZED.MY_POSTS}
        component={MyPostsScreen}
        options={{
          tabBarLabel: t('tabMyPosts'),
          title: t('tabMyPosts'),
        }}
      />
    </Tab.Navigator>
  )
}
