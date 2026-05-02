import { Text, View } from 'react-native'
import '@shared/libs/i18n'
import { ThemeProvider } from '@app/providers'

function App() {
  return (
    <ThemeProvider>
      <View>
        <Text>Share your tale</Text>
      </View>
    </ThemeProvider>
  )
}

export default App
