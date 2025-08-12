import { NavigationContainer } from '@react-navigation/native'

import { TopTabsRouters } from './top-tabs.routes'

export function Routes() {
  return (
    <NavigationContainer>
      <TopTabsRouters />
    </NavigationContainer>
  )
}
