/** @format */

import { memo } from 'react'
import { Card } from '../../shared/ui'
import { Quote } from 'lucide-react'
import { ACCENT } from '../../shared/config/constants'

export const TestimonialCard = memo(function TestimonialCard({ testimonial }) {
  return (
    <Card className='relative h-full overflow-hidden'>
      {/* Background Quote Icon */}
      <div className='pointer-events-none absolute -right-4 -top-4 opacity-5'>
        <Quote
          className='h-32 w-32'
          strokeWidth={1.5}
          style={{ color: ACCENT }}
        />
      </div>

      {/* Content */}
      <div className='relative z-10'>
        <div className='mb-3 flex items-center gap-3'>
          <div className='h-10 w-10 shrink-0 overflow-hidden rounded-full bg-zinc-800'>
            <img
              src={testimonial.image}
              alt={testimonial.author}
              loading='lazy'
              width='40'
              height='40'
              className='h-full w-full object-cover'
            />
          </div>
          <div className='text-xs text-zinc-500'>{testimonial.author}</div>
        </div>
        <p className='text-sm text-zinc-300'>"{testimonial.quote}"</p>
      </div>
    </Card>
  )
})
