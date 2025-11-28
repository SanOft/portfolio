/** @format */

import { motion } from 'framer-motion'
import { ACCENT, sectionVariants } from '../config/constants'

export function Section({ id, title, subtitle, children }) {
  return (
    <motion.section
      id={id}
      className='scroll-mt-24 py-14 sm:py-20'
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={sectionVariants}
    >
      <div className='mx-auto max-w-6xl px-6'>
        <div className='mb-8 text-center'>
          <h2 className='text-2xl font-bold tracking-tight text-zinc-100'>
            <span className='mr-2 align-middle' style={{ color: ACCENT }}>
              ▮
            </span>
            {title}
          </h2>
          {subtitle && <p className='mt-2 text-sm text-zinc-400'>{subtitle}</p>}
        </div>
        {children}
      </div>
    </motion.section>
  )
}
