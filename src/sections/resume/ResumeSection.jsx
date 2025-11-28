/** @format */

import { ExternalLink } from 'lucide-react'
import { Section } from '../../shared/ui'
import { ACCENT } from '../../shared/config/constants'
import myPhoto from '../../assets/images/my-photo.avif'
import { handleLinkClick } from '../../shared/lib/utils/navigate'
const skills = [
  'JavaScript (ES6+)',
  'React',
  'Vite',
  'Node.js(basic)',
  'TanStack Query',

  'Ant Design',
  'Tailwind CSS',
  'Styled Components',
  'Framer Motion',
  'Responsive Design',

  'React Query',
  'Chart.js',
  'Google Maps API',
  'React Router',
  'Leaflet',
  'Trimble Map',
  'Agile/Scrum Methodology',
  'Jira',

  'Git',
  'Bitbucket',
  'Webpack',
  'ESLint',
  'Prettier',
  'Feature-Sliced Design',
  'Atomic Design',

  'RESTful APIs',
  'Axios',
  'Fetch API',
  'Accessibility (a11y)',
  'Performance Optimization',
  'Code Review',
  'Yandex Metrika',
  'Google Analytics',
  'Firebase',
  'Socket.io',
  'WebSockets',
  'Web Worker',
]

export function ResumeSection() {
  return (
    <Section id='resume' title='Résumé' subtitle='Experience & Education'>
      <div className='grid items-center gap-8 md:grid-cols-2'>
        <div>
          <p className='text-sm text-zinc-400 mb-4'>
            With 4+ years of experience, I craft performant, scalable, and
            accessible front-end architectures for enterprise systems. I
            specialize in building maintainable UI solutions that power complex
            applications such as TMS, ERP, and CRM platforms.
          </p>
          <ul className='space-y-2 text-sm text-zinc-400'>
            <li>
              <span style={{ color: ACCENT }}>•</span> Senior Frontend and Team
              Lead Developer at Digital One LLC & CargoPrime Corp
            </li>

            <li className='flex items-center gap-2 flex-wrap'>
              <span style={{ color: ACCENT }}>•</span>{' '}
              {skills.map((skill) => (
                <span
                  key={skill}
                  className='rounded-full px-3 py-1 text-xs text-zinc-300'
                  style={{
                    border: `1px solid ${ACCENT}40`,
                    backgroundColor: `${ACCENT}1A`,
                  }}
                >
                  {skill}
                </span>
              ))}
            </li>
            {/* <li className='flex items-center gap-2 flex-wrap'>
              <span style={{ color: ACCENT }}>•</span>{' '}
              {skills['UI/UX'].map((skill) => (
                <span
                  key={skill}
                  className='rounded-full px-3 py-1 text-xs text-zinc-300'
                  style={{
                    border: `1px solid ${ACCENT}40`,
                    backgroundColor: `${ACCENT}1A`,
                  }}
                >
                  {skill}
                </span>
              ))}
            </li>
            <li className='flex items-center gap-2 flex-wrap'>
              <span style={{ color: ACCENT }}>•</span>{' '}
              {skills['Tools & Libraries'].map((skill) => (
                <span
                  key={skill}
                  className='rounded-full px-3 py-1 text-xs text-zinc-300'
                  style={{
                    border: `1px solid ${ACCENT}40`,
                    backgroundColor: `${ACCENT}1A`,
                  }}
                >
                  {skill}
                </span>
              ))}
            </li> */}
          </ul>
          <a
            href='/resume'
            onClick={handleLinkClick}
            className='mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-black hover:opacity-90'
            style={{ backgroundColor: ACCENT }}
            aria-label='View full résumé of Sanjar Juraev'
            title='View full résumé of Sanjar Juraev'
          >
            View full résumé <ExternalLink className='h-4 w-4' />
          </a>
        </div>
        <div className='rounded-2xl border border-zinc-800 bg-zinc-900/50 p-2'>
          <img
            src={myPhoto}
            alt='Sanjar Juraev'
            loading='lazy'
            width='400'
            height='533'
            className='h-[400px] w-full rounded-xl object-cover'
          />
        </div>
      </div>
    </Section>
  )
}
