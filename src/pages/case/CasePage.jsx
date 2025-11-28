/** @format */

import { ArrowLeft, ExternalLink, Lock } from 'lucide-react'
import { Header } from '../../widgets/header'
import { Badge } from '../../shared/ui'
import { demoProjects, ACCENT } from '../../shared/config/constants'
import { handleLinkClick } from '../../shared/lib/utils/navigate'

export function CasePage({ slug }) {
  const proj = demoProjects.find((p) => p.slug === slug) || {
    title: 'Project',
    desc: '',
    tags: [],
    features: [],
    myRole: '',
    isShareable: false,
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
        <h1 className='text-2xl font-bold text-zinc-100'>{proj.title}</h1>
        <p className='mt-2 text-zinc-400'>{proj.desc}</p>
        {/* <div className='mt-4 flex flex-wrap gap-2'>
          {proj.tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div> */}

        {/* Live Link or Private Notice */}
        <div className='mt-4'>
          {proj.isShareable ? (
            <a
              href={proj.link}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 text-sm hover:underline'
              style={{ color: ACCENT }}
              aria-label='Visit Live Website of Sanjar Juraev'
              title='Visit Live Website of Sanjar Juraev'
            >
              <ExternalLink className='h-4 w-4' />
              Visit Live Website
            </a>
          ) : (
            <div className='inline-flex items-center gap-2 text-sm text-zinc-500'>
              <Lock className='h-4 w-4' />
              This is an internal project and not publicly accessible
            </div>
          )}
        </div>

        <div className='mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6'>
          <h2 className='text-base font-semibold' style={{ color: ACCENT }}>
            What is it?
          </h2>
          <p className='mt-2 text-sm leading-relaxed text-zinc-300'>
            {proj.desc}
          </p>

          {proj.features && proj.features.length > 0 && (
            <>
              <h2
                className='mt-6 text-base font-semibold'
                style={{ color: ACCENT }}
              >
                Key Features
              </h2>
              <ul className='mt-2 space-y-2 text-sm text-zinc-300'>
                {proj.features.map((feature, i) => (
                  <li key={i} className='flex gap-2'>
                    <span style={{ color: ACCENT }}>•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2
            className='mt-6 text-base font-semibold'
            style={{ color: ACCENT }}
          >
            Technologies Used
          </h2>
          <div className='mt-2 flex flex-wrap gap-2'>
            {proj.tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>

          <h2
            className='mt-6 text-base font-semibold'
            style={{ color: ACCENT }}
          >
            My Role
          </h2>
          <p className='mt-2 text-sm leading-relaxed text-zinc-300'>
            {proj.myRole ||
              'Frontend lead: architecture, performance, accessibility, and delivery.'}
          </p>
        </div>
      </div>
    </main>
  )
}
