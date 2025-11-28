/** @format */

/**
 * Register Service Worker for offline support and caching
 * Only runs in production and when browser supports service workers
 */
export function registerServiceWorker() {
  // Only register in production
  if (import.meta.env.DEV) {
    return
  }

  // Check if service workers are supported
  if (!('serviceWorker' in navigator)) {
    return
  }

  // Register after page load to not impact performance
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((registration) => {
        console.log('✅ Service Worker registered:', registration.scope)

        // Check for updates periodically
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (
                newWorker.state === 'installed' &&
                navigator.serviceWorker.controller
              ) {
                // New service worker available, notify user
                console.log('🔄 New version available! Refresh to update.')
              }
            })
          }
        })
      })
      .catch((error) => {
        console.error('❌ Service Worker registration failed:', error)
      })
  })
}
