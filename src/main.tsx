import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Capacitor } from '@capacitor/core'
import { SplashScreen } from '@capacitor/splash-screen'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Native apps: hide the launch screen as soon as the first frame has painted,
// so the splash never adds waiting time (Doherty threshold). The web build
// has no native splash, so this is skipped there.
if (Capacitor.isNativePlatform()) {
  requestAnimationFrame(() => {
    void SplashScreen.hide({ fadeOutDuration: 250 })
  })
}
