import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from 'react-error-boundary'
import './index.css'
import App from './App.jsx'
import { ErrorFallback } from './app/ErrorFallback'
import { registerServiceWorker } from './shared/lib/utils/registerSW'

// Lazy load Speed Insights to not block critical rendering
const SpeedInsights = lazy(() =>
  import('@vercel/speed-insights/react').then((module) => ({
    default: module.SpeedInsights,
  }))
)

// Register service worker for offline support
registerServiceWorker()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error, errorInfo) => {
        // Log to error tracking service in production (e.g., Sentry)
        console.error('Error caught by boundary:', error, errorInfo)
      }}
    >
      <App />
      {/* Load Speed Insights after critical content */}
      <Suspense fallback={null}>
        <SpeedInsights />
      </Suspense>
    </ErrorBoundary>
  </StrictMode>,
)
