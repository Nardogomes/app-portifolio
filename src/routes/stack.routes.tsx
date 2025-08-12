import { createStackNavigator } from '@react-navigation/stack'

import { MainScreen } from '../screens/MainScreen/MainScreen'
import { SkillScreen } from '../screens/SkillScreen/SkillScreen'

const { Navigator, Screen } = createStackNavigator()

export function StackRoutes() {
  return (
    <Navigator>
      <Screen
        name='main'
        component={MainScreen}
        options={{
          title: 'Home'
        }}
      />

      <Screen
        name='skill'
        component={SkillScreen}
      />
    </Navigator>
  )
}
