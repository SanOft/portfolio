/** @format */

import { memo } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { Card, ProgressiveImage } from '../../shared/ui'
import { ACCENT } from '../../shared/config/constants'
import { handleLinkClick } from '../../shared/lib/utils/navigate'

export const ProjectCard = memo(function ProjectCard({ project }) {
  return (
    <Card className='h-full p-4'>
      <motion.div
        whileHover={{ scale: 1.02 }}
        className='aspect-video w-full overflow-hidden rounded-lg bg-zinc-800'
      >
        {project.image ? (
          <ProgressiveImage
            src={project.image}
            srcSet={project.srcSet || undefined}
            sizes={
              project.srcSet
                ? '(max-width: 640px) 200px, (max-width: 1024px) 400px, 800px'
                : undefined
            }
            alt={project.title}
            width='400'
            height='225'
            className='h-full w-full object-cover'
          />
        ) : (
          <div className='flex h-full w-full items-center justify-center text-zinc-600'>
            <span className='text-sm'>No preview</span>
          </div>
        )}
      </motion.div>
      <h3 className='mt-3 text-base font-semibold text-zinc-100'>
        {project.title}
      </h3>
      <p className='mt-1 text-sm text-zinc-400'>{project.desc}</p>
      <a
        href={`/case/${project.slug}`}
        onClick={handleLinkClick}
        className='mt-3 inline-flex items-center gap-2 text-sm hover:underline'
        style={{ color: ACCENT }}
        aria-label={`Go to ${project.title} Project`}
        title={`Go to ${project.title} Project`}
      >
        View case study <ExternalLink className='h-4 w-4' />
      </a>
    </Card>
  )
})
