import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { MainScreen } from '../screens/MainScreen/MainScreen'
import { SkillScreen } from '../screens/SkillScreen/SkillScreen'

const { Navigator, Screen } = createMaterialTopTabNavigator()

export function TopTabsRouters() {
  return (
    <Navigator
      screenOptions={{
        tabBarItemStyle: { height: 100 },
        tabBarLabelStyle: {
          fontSize: 18,
          fontWeight: 'bold'
        }
      }}
    >
      <Screen name='Home' component={MainScreen} />
      <Screen name='Skills' component={SkillScreen} />
    </Navigator>
  )
}
