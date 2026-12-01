import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Footer } from './ui/Footer'
import { ErrorBoundary } from './ui/ErrorBoundary'
import { applySettings, loadSettings } from './game/settings'
import { initPwa } from './ui/pwa'
import { UpdateToast } from './ui/UpdateToast'

// Apply theme and text size before the first paint.
applySettings(loadSettings())
// Offline copy, update notices and the install prompt.
initPwa()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary whole>
      <App />
    </ErrorBoundary>
    <Footer />
    <UpdateToast />
  </StrictMode>,
)
