import { Text, View } from 'react-native'
import '@shared/libs/i18n'
import { FontsProvider, ThemeProvider } from '@app/providers'

function App() {
  return (
    <FontsProvider>
      <ThemeProvider>
        <View>
          <Text>Share your tale</Text>
        </View>
      </ThemeProvider>
    </FontsProvider>
  )
}

export default App
