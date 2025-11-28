/** @format */

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { ACCENT } from '../../shared/config/constants'

export function ScrollTopFab() {
  const [show, setShow] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const total = doc.scrollHeight - doc.clientHeight
      const p = total > 0 ? window.scrollY / total : 0
      setProgress(Math.max(0, Math.min(1, p)))
      setShow(window.scrollY > 400)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const size = 54,
    stroke = 4,
    r = (size - stroke) / 2,
    c = 2 * Math.PI * r

  return (
    <motion.button
      type='button'
      aria-label='Go to top'
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={
        show
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.8, y: 20 }
      }
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      className='fixed bottom-6 right-6 z-50 grid place-items-center rounded-2xl'
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className='absolute'>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke='#1f2937'
          strokeWidth={stroke}
          fill='none'
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={ACCENT}
          strokeWidth={stroke}
          fill='none'
          strokeDasharray={c}
          strokeDashoffset={c * (1 - progress)}
          strokeLinecap='round'
        />
      </svg>
      <div
        className='inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-xl ring-1 ring-white/10'
        style={{
          backgroundImage: `linear-gradient(135deg, ${ACCENT}, #00A482 60%, #008E73)`,
        }}
      >
        <ArrowUp className='h-5 w-5' />
      </div>
    </motion.button>
  )
}
