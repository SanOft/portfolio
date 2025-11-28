/** @format */

import { Header } from '../../widgets/header'
import { Hero } from '../../widgets/hero'
import { ScrollTopFab } from '../../widgets/scroll-top-fab'
import { Services } from '../../sections/services'
import { Portfolio } from '../../sections/portfolio'
import { Testimonials } from '../../sections/testimonials'
import { ResumeSection } from '../../sections/resume'
import { Contact } from '../../sections/contact'

export function HomePage() {
  return (
    <>
      {/* Skip navigation link for keyboard users */}
      <a
        href='#main-content'
        className='sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-zinc-900 focus:text-white focus:rounded-lg focus:ring-2 focus:ring-[#00BD95]'
      >
        Skip to main content
      </a>

      <main
        id='main-content'
        className='min-h-screen bg-linear-to-b from-zinc-950 via-zinc-950 to-zinc-950 text-zinc-100 antialiased'
      >
        <div className='relative mx-auto max-w-6xl px-6 pt-10'>
          <Header />
          <Hero />
        </div>
        <Services />
        <Portfolio />
        <Testimonials />
        <ResumeSection />
        <Contact />
        <ScrollTopFab />
      </main>
    </>
  )
}
