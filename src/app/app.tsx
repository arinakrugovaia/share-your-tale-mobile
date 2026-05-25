import '@shared/libs/i18n'
import { useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { RootNavigator } from '@app/navigation'
import { AppProviders } from '@app/providers'
import { AnimatedBootstrap } from '@shared/ui/animated-bootstrap'
import { APP_LIGHT_THEME_ID, useAppTheme } from '@shared/libs/theme'

function AppContent() {
  const [bootstrapVisible, setBootstrapVisible] = useState(true)
  const { theme } = useAppTheme()

  return (
    <>
      <RootNavigator />
      {bootstrapVisible && (
        <AnimatedBootstrap onAnimationEnd={() => setBootstrapVisible(false)} />
      )}
      <StatusBar style={theme.id === APP_LIGHT_THEME_ID ? 'dark' : 'light'} />
    </>
  )
}

function App() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  )
}

export default App
