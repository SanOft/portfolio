/** @format */

export function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className='flex min-h-screen items-center justify-center bg-zinc-950 px-6'>
      <div className='max-w-md text-center'>
        <div className='mb-6'>
          <svg
            className='mx-auto h-16 w-16 text-red-400'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
            />
          </svg>
        </div>

        <h1 className='mb-4 text-2xl font-bold text-white'>
          Oops! Something went wrong
        </h1>

        <p className='mb-6 text-zinc-400'>
          We're sorry for the inconvenience. The application encountered an
          unexpected error.
        </p>

        {import.meta.env.DEV && error && (
          <details className='mb-6 rounded-lg bg-zinc-900/50 p-4 text-left'>
            <summary className='cursor-pointer text-sm font-medium text-zinc-300'>
              Error Details (Development Only)
            </summary>
            <pre className='mt-2 overflow-auto text-xs text-red-400'>
              {error.message}
              {'\n\n'}
              {error.stack}
            </pre>
          </details>
        )}

        <div className='flex flex-col gap-3 sm:flex-row sm:justify-center'>
          <button
            aria-label='Try again'
            title='Try again'
            onClick={resetErrorBoundary}
            className='rounded-lg bg-[#00BD95] px-6 py-3 font-medium text-white hover:bg-[#00a580] focus:outline-none focus:ring-2 focus:ring-[#00BD95] focus:ring-offset-2 focus:ring-offset-zinc-950'
          >
            Try Again
          </button>

          <a
            href='/'
            aria-label='Go to Home page'
            title='Go to Home page'
            className='rounded-lg border border-zinc-700 px-6 py-3 font-medium text-white hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-700 focus:ring-offset-2 focus:ring-offset-zinc-950'
          >
            Go Home
          </a>
        </div>

        <p className='mt-6 text-sm text-zinc-500'>
          If this problem persists, please contact{' '}
          <a
            href='mailto:sanjar.juraev0409@gmail.com'
            className='text-[#00BD95] hover:underline'
            aria-label='Email to Sanjar Juraev: sanjar.juraev0409@gmail.com'
            title='Email to Sanjar Juraev'
            mailto='sanjar.juraev0409@gmail.com'
            target='_blank'
            rel='noopener noreferrer'
          >
            sanjar.juraev0409@gmail.com
          </a>
        </p>
      </div>
    </div>
  )
}
