/** @format */

import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import { Section, Card } from '../../shared/ui'
import { ExternalLink } from 'lucide-react'
import { ACCENT } from '../../shared/config/constants'
import { services } from '../../shared/config/servicesData.jsx'
import { handleLinkClick } from '../../shared/lib/utils/navigate'

// Separate ServiceCard component with local hover state - prevents parent re-renders
const ServiceCard = memo(({ service }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className='h-full'
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className='mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg'
        style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}
        animate={isHovered ? { rotateY: 180 } : { rotateY: 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        {service.icon}
      </motion.div>
      <h3 className='text-sm font-semibold text-zinc-100'>{service.title}</h3>
      <p className='mt-2 text-sm text-zinc-400'>{service.text}</p>

      <a
        href={`/service-case/${service.slug}`}
        onClick={handleLinkClick}
        className='mt-3 inline-flex items-center gap-2 text-sm hover:underline'
        style={{ color: ACCENT }}
        aria-label={`Go to ${service.title}`}
        title={`Go to ${service.title}`}
      >
        View more <ExternalLink className='h-4 w-4' />
      </a>
    </Card>
  )
})

ServiceCard.displayName = 'ServiceCard'

export function Services() {
  return (
    <Section id='services' title='What I Do' subtitle='Skills & focus areas'>
      <div className='grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4'>
        {services.map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>
    </Section>
  )
}
