import { ReactNode } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { FontsProvider } from './fonts-provider/fonts-provider'
import { ThemeProvider } from './theme-provider/theme-provider'
import { ApolloProvider } from '@apollo/client/react'
import { apolloClient } from '@shared/libs/apollo/client'
import { AuthProvider } from './auth-provider/auth-provider'

type AppProvidersProps = {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <GestureHandlerRootView>
      <ApolloProvider client={apolloClient}>
        <AuthProvider>
          <SafeAreaProvider>
            <FontsProvider>
              <ThemeProvider>{children}</ThemeProvider>
            </FontsProvider>
          </SafeAreaProvider>
        </AuthProvider>
      </ApolloProvider>
    </GestureHandlerRootView>
  )
}
