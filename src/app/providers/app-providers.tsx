import { ReactNode } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { FontsProvider } from './fonts-provider/fonts-provider'
import { ThemeProvider } from './theme-provider/theme-provider'

type AppProvidersProps = {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <FontsProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </FontsProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
