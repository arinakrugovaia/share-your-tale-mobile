import { Text, View } from 'react-native'
import { ThemeProvider } from '@app/providers'

function App() {
  return (
    <ThemeProvider>
      <View>
        <Text>Share your tales</Text>
      </View>
    </ThemeProvider>
  )
}

export default App
