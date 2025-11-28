/** @format */

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import { Linkedin, Send } from 'lucide-react'
import { ACCENT } from '../../shared/config/constants'
import { StyledLogo } from '../../shared/config/StyledIcons.jsx'
import { handleLinkClick } from '../../shared/lib/utils/navigate'

// Static navigation links - stable across renders
const NAV_LINKS = [
  { id: 'services', label: 'What I Do', type: 'section' },
  { id: 'portfolio', label: 'Portfolio', type: 'section' },
  { id: 'resume', label: 'My Resume', type: 'section' },
  { id: 'contact', label: 'Contact', type: 'section' },
]

export function Header() {
  const [activeSection, setActiveSection] = useState('')
  const debounceTimerRef = useRef(null)

  // Track active section on scroll with debounce for better performance
  useEffect(() => {
    const sections = ['services', 'portfolio', 'resume', 'contact']

    // Debounce active section updates to prevent excessive re-renders
    const debouncedSetActiveSection = (sectionId) => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
      debounceTimerRef.current = setTimeout(() => {
        setActiveSection(sectionId)
      }, 100) // 100ms debounce
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            debouncedSetActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3, rootMargin: '-100px 0px -50% 0px' }
    )

    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => {
      observer.disconnect()
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [])

  // Memoized scroll handler prevents recreation on every render
  const scrollToSection = useCallback((e, sectionId) => {
    e.preventDefault()
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 100 // Account for sticky header
      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }, [])

  return (
    <nav className='sticky top-0 z-40 mb-10 flex items-center justify-between rounded-2xl border border-zinc-800/70 bg-zinc-900/60 px-4 py-3 backdrop-blur md:px-6'>
      <a
        href='/'
        onClick={handleLinkClick}
        aria-label='Sanjar Juraev Portfolio - Home'
        className='text-sm font-semibold text-zinc-100'
      >
        <StyledLogo color={ACCENT} className='w-15 h-15' />
      </a>
      <ul className='hidden items-center gap-6 text-sm text-zinc-300 sm:flex'>
        {NAV_LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              onClick={(e) => scrollToSection(e, link.id)}
              className='relative inline-block transition hover:opacity-90'
              style={{ color: ACCENT }}
              aria-label={`Go to ${link.label} section`}
              title={`Go to ${link.label} section`}
            >
              {link.label}
              {activeSection === link.id && (
                <motion.span
                  layoutId='activeSection'
                  className='absolute -bottom-1 left-0 h-0.5 w-full rounded-full'
                  style={{ backgroundColor: ACCENT }}
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                />
              )}
            </a>
          </li>
        ))}
      </ul>
      <div className='flex items-center gap-2'>
        <a
          aria-label='Go to Telegram of Sanjar Juraev: https://t.me/softwre_engineer'
          href='https://t.me/softwre_engineer'
          target='_blank'
          rel='noopener noreferrer'
          className='min-w-11 min-h-11 rounded-lg flex items-center justify-center text-zinc-400 transition hover:opacity-90'
          style={{ color: ACCENT }}
          title='Go to Telegram of Sanjar Juraev'
        >
          <Send className='h-5 w-5' />
        </a>
        <a
          aria-label='Go to LinkedIn of Sanjar Juraev: https://www.linkedin.com/in/sanjar-juraev-7862671b3/'
          href='https://www.linkedin.com/in/sanjar-juraev-7862671b3/'
          target='_blank'
          rel='noopener noreferrer'
          className='min-w-11 min-h-11 rounded-lg flex items-center justify-center text-zinc-400 transition hover:opacity-90'
          style={{ color: ACCENT }}
          title='Go to LinkedIn of Sanjar Juraev'
        >
          <Linkedin className='h-5 w-5' />
        </a>
      </div>
    </nav>
  )
}
