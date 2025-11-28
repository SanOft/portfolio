/** @format */

import { lazy, Suspense, useState } from 'react'
import { useHashRoute } from '../shared/lib/hooks'
import { HomePage } from '../pages/home'
import { Preloader } from '../widgets/preloader'

// Lazy-load non-critical pages to reduce initial bundle size
const CasePage = lazy(() =>
  import('../pages/case').then((module) => ({ default: module.CasePage }))
)
const ServiceCasePage = lazy(() =>
  import('../pages/case').then((module) => ({
    default: module.ServiceCasePage,
  }))
)
const ResumePage = lazy(() =>
  import('../pages/resume').then((module) => ({ default: module.ResumePage }))
)

// Loading component for Suspense fallback
function PageLoader() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-linear-to-b from-zinc-950 via-zinc-950 to-zinc-950'>
      <div className='text-center'>
        <div className='h-8 w-8 animate-spin rounded-full border-4 border-zinc-700 border-t-[#00BD95]'></div>
        <p className='mt-4 text-sm text-zinc-400'>Loading...</p>
      </div>
    </div>
  )
}

export default function App() {
  const route = useHashRoute()
  const [preloaderComplete, setPreloaderComplete] = useState(false)

  return (
    <>
      {!preloaderComplete && (
        <Preloader onComplete={() => setPreloaderComplete(true)} />
      )}
      {preloaderComplete && (
        <>
          {route.name === 'case' && (
            <Suspense fallback={<PageLoader />}>
              <CasePage slug={route.slug} />
            </Suspense>
          )}
          {route.name === 'service-case' && (
            <Suspense fallback={<PageLoader />}>
              <ServiceCasePage slug={route.slug} />
            </Suspense>
          )}
          {route.name === 'resume' && (
            <Suspense fallback={<PageLoader />}>
              <ResumePage />
            </Suspense>
          )}
          {!route.name || route.name === 'home' ? <HomePage /> : null}
        </>
      )}
    </>
  )
}
