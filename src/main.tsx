import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Footer } from './ui/Footer'
import { ErrorBoundary } from './ui/ErrorBoundary'
import { applySettings, loadSettings } from './game/settings'

// Apply theme and text size before the first paint.
applySettings(loadSettings())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary whole>
      <App />
    </ErrorBoundary>
    <Footer />
  </StrictMode>,
)
