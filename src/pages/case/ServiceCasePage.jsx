/** @format */

import { ArrowLeft } from 'lucide-react'
import { Header } from '../../widgets/header'
import { Badge } from '../../shared/ui'
import { ACCENT } from '../../shared/config/constants'
import { services } from '../../shared/config/servicesData.jsx'
import { handleLinkClick } from '../../shared/lib/utils/navigate'

export function ServiceCasePage({ slug }) {
  const service = services.find((s) => s.slug === slug) || {
    title: 'Service',
    general: '',
    howIDo: [],
    highlights: [],
    snippets: [],
    tags: [],
  }

  return (
    <main className='min-h-screen bg-linear-to-b from-zinc-950 via-zinc-950 to-zinc-950 text-zinc-100 antialiased'>
      <div className='mx-auto max-w-5xl px-6 py-8'>
        <Header />
        <a
          href='/'
          onClick={handleLinkClick}
          className='mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200'
          aria-label='Go to Home page'
          title='Go to Home page'
        >
          <ArrowLeft className='h-4 w-4' /> Back
        </a>

        <h1 className='text-3xl font-bold text-zinc-100'>{service.title}</h1>
        <p className='mt-4 text-base leading-relaxed text-zinc-300'>
          {service.general}
        </p>

        {/* How I Do It */}
        {service.howIDo && service.howIDo.length > 0 && (
          <div className='mt-8'>
            <h2 className='text-xl font-semibold' style={{ color: ACCENT }}>
              How I Do It
            </h2>
            <ul className='mt-4 space-y-3 text-sm text-zinc-300'>
              {service.howIDo.map((item, i) => (
                <li key={i} className='flex gap-3'>
                  <span
                    className='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full'
                    style={{ backgroundColor: ACCENT }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Highlights */}
        {service.highlights && service.highlights.length > 0 && (
          <div className='mt-8'>
            <h2 className='text-xl font-semibold' style={{ color: ACCENT }}>
              Impact & Results
            </h2>
            <div className='mt-4 grid gap-4 sm:grid-cols-2'>
              {service.highlights.map((highlight, i) => (
                <div
                  key={i}
                  className='rounded-xl border border-zinc-800/70 bg-zinc-900/30 p-4'
                >
                  <p className='text-sm font-medium text-zinc-200'>
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Code Snippets */}
        {service.snippets && service.snippets.length > 0 && (
          <div className='mt-8'>
            <h2 className='text-xl font-semibold' style={{ color: ACCENT }}>
              Code Examples
            </h2>
            <div className='mt-4 space-y-4'>
              {service.snippets.map((snippet, i) => (
                <div
                  key={i}
                  className='overflow-hidden rounded-xl border border-zinc-800/70 bg-zinc-900/30'
                >
                  <div className='flex items-center justify-between border-b border-zinc-800/50 bg-zinc-950/40 px-4 py-2'>
                    <span className='text-sm font-medium text-zinc-300'>
                      {snippet.label}
                    </span>
                    <span className='text-xs text-zinc-500'>
                      {snippet.lang}
                    </span>
                  </div>
                  <pre className='overflow-x-auto p-4 text-xs leading-relaxed text-zinc-300'>
                    <code>{snippet.code}</code>
                  </pre>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Technologies */}
        <div className='mt-8'>
          <h2 className='text-xl font-semibold' style={{ color: ACCENT }}>
            Technologies & Tools
          </h2>
          <div className='mt-4 flex flex-wrap gap-2'>
            {service.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
