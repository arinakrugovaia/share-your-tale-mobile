import '@shared/libs/i18n'
import { FontsProvider, ThemeProvider } from '@app/providers'
import { RootNavigator } from '@app/navigation'

function App() {
  return (
    <FontsProvider>
      <ThemeProvider>
        <RootNavigator />
      </ThemeProvider>
    </FontsProvider>
  )
}

export default App
