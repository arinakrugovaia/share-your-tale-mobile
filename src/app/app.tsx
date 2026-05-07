import '@shared/libs/i18n'
import { RootNavigator } from '@app/navigation'
import { AppProviders } from '@app/providers'

function App() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  )
}

export default App
