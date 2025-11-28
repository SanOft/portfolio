/** @format */

import { Section, Card } from '../../shared/ui'
import { ContactForm } from '../../features/contact-form'
import { ACCENT } from '../../shared/config/constants'
import { StyledLogo } from '../../shared/config/StyledIcons.jsx'

export function Contact() {
  return (
    <Section
      id='contact'
      title='Contact With Me'
      subtitle="Let's build something great"
    >
      <div className='grid gap-6 sm:grid-cols-3'>
        <Card className='sm:col-span-2'>
          <h3 className='text-base font-semibold text-zinc-100'>Message</h3>
          <ContactForm />
        </Card>
        <div
          className='relative overflow-hidden rounded-2xl border border-zinc-800/70 p-6'
          style={{
            background: `url(${StyledLogo})`,
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
          }}
        >
          <div className='relative z-10'>
            <div className='pointer-events-none absolute -right-4 -top-4 opacity-5'>
              <StyledLogo
                // className='h-100 w-100'
                className='w-80 h-80'
                strokeWidth={1.5}
                color={ACCENT}
              />
            </div>
            <h3 className='text-base font-semibold' style={{ color: ACCENT }}>
              Quick links
            </h3>
            <ul className='mt-4 space-y-3 text-sm'>
              <li className='flex items-center justify-between gap-3'>
                <span className='text-zinc-400'>Telegram</span>
                <a
                  className='rounded-lg px-3 py-1.5 ring-1 ring-zinc-700/70 hover:bg-zinc-800'
                  href='https://t.me/softwre_engineer'
                  target='_blank'
                  rel='noopener noreferrer'
                  style={{ color: ACCENT }}
                  aria-label='Go to Telegram of Sanjar Juraev'
                  title='Go to Telegram of Sanjar Juraev'
                >
                  Profile
                </a>
              </li>
              <li className='flex items-center justify-between gap-3'>
                <span className='text-zinc-400'>LinkedIn</span>
                <a
                  className='rounded-lg px-3 py-1.5 ring-1 ring-zinc-700/70 hover:bg-zinc-800'
                  href='https://www.linkedin.com/in/sanjar-juraev-7862671b3/'
                  target='_blank'
                  rel='noopener noreferrer'
                  style={{ color: ACCENT }}
                  aria-label='Go to LinkedIn of Sanjar Juraev'
                  title='Go to LinkedIn of Sanjar Juraev'
                >
                  Profile
                </a>
              </li>
              <li className='flex items-center justify-between gap-3'>
                <span className='text-zinc-400'>Phone</span>
                <a
                  className='rounded-lg px-3 py-1.5 ring-1 ring-zinc-700/70 hover:bg-zinc-800'
                  href='tel:+998884615500'
                  style={{ color: ACCENT }}
                  aria-label='Call to Sanjar Juraev: +998 88 461 55 00'
                  title='Call to Sanjar Juraev'
                >
                  +998 88 461 55 00
                </a>
              </li>
              <li className='flex items-center justify-between gap-3'>
                <span className='text-zinc-400'>Email</span>
                <a
                  className='rounded-lg px-3 py-1.5 ring-1 ring-zinc-700/70 hover:bg-zinc-800'
                  href='mailto:sanjar.juraev0409@gmail.com'
                  style={{ color: ACCENT }}
                  aria-label='Email to Sanjar Juraev: sanjar.juraev0409@gmail.com'
                  title='Email to Sanjar Juraev'
                >
                  sanjar.juraev0409@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p className='mt-8 text-center text-xs text-zinc-500'>
        © {new Date().getFullYear()} Sanjar Juraev · All rights reserved
      </p>
    </Section>
  )
}
