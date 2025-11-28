/** @format */

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail } from 'lucide-react'
import { Button, ProgressiveImage } from '../../shared/ui'
import { ACCENT } from '../../shared/config/constants'
import myPhoto from '../../assets/images/my-photo.avif'
import myPhoto640w from '../../assets/images/my-photo-640w.avif'
import myPhoto518w from '../../assets/images/my-photo-518w.avif'
import myPhoto320w from '../../assets/images/my-photo-320w.avif'

export function Hero() {
  return (
    <div className='grid items-center gap-8 sm:grid-cols-2'>
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='text-3xl font-bold tracking-tight text-zinc-100 sm:text-5xl'
        >
          Hi, I'm <span style={{ color: ACCENT }}>Sanjar</span>
          <br />a Frontend Developer.
        </motion.h1>
        <p className='mt-4 max-w-xl text-zinc-400'>
          I create performant, accessible, and visually refined browser-based
          applications — including websites, ERP, CRM, and TMS platforms. I
          transform ideas into modern, functional, and engaging digital
          solutions.
        </p>
        <div className='mt-6 flex flex-wrap gap-3'>
          <Button
            href='#portfolio'
            aria-label='Go to Portfolio of Sanjar Juraev'
            title='Go to Portfolio Section'
          >
            View Work
          </Button>
          <Button
            href='#contact'
            variant='secondary'
            aria-label='Go to Contact of Sanjar Juraev'
            title='Go to Contacts Section'
          >
            Contact
          </Button>
        </div>
        <div className='mt-6 flex flex-wrap items-center gap-3 text-sm text-zinc-400'>
          <div className='inline-flex items-center gap-2'>
            <MapPin className='h-4 w-4' style={{ color: ACCENT }} />
            <span>Tashkent, UZ</span>
          </div>
          <div className='inline-flex items-center gap-2'>
            <Phone className='h-4 w-4' style={{ color: ACCENT }} />
            <a
              href='tel:+998884615500'
              className='hover:underline'
              aria-label='Call to Sanjar Juraev: +998 88 461 55 00'
              title='Make a call to Sanjar Juraev'
            >
              +998 88 461 55 00
            </a>
          </div>
          <div className='inline-flex items-center gap-2'>
            <Mail className='h-4 w-4' style={{ color: ACCENT }} />
            <a
              href='mailto:sanjar.juraev0409@gmail.com'
              className='hover:underline'
              aria-label='Email to Sanjar Juraev: sanjar.juraev0409@gmail.com'
              title='Email to Sanjar Juraev'
            >
              sanjar.juraev0409@gmail.com
            </a>
          </div>
        </div>
      </div>
      <div className='mx-auto max-w-sm'>
        <div className='rounded-[24px] border border-zinc-800/70 bg-zinc-900/60 p-2 shadow-xl overflow-hidden'>
          <ProgressiveImage
            src={myPhoto640w}
            srcSet={`${myPhoto320w} 320w, ${myPhoto518w} 518w, ${myPhoto640w} 640w, ${myPhoto} 1280w`}
            sizes='(max-width: 640px) 320px, 518px'
            fetchPriority='high'
            alt='Sanjar Juraev'
            width='518'
            height='693'
            className='aspect-3/4 w-full overflow-hidden rounded-[18px] object-cover'
          />
        </div>
      </div>
    </div>
  )
}
