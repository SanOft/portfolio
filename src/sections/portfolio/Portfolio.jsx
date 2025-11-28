/** @format */

import { Section } from '../../shared/ui'
import { InfiniteCarousel } from '../../widgets/infinite-carousel'
import { ProjectCard } from '../../features/project-card'
import { demoProjects } from '../../shared/config/constants'

export function Portfolio({ projects }) {
  const items = projects && projects.length ? projects : demoProjects

  return (
    <Section id='portfolio' title='My Portfolio' subtitle='Selected projects'>
      <InfiniteCarousel
        items={items}
        render={(project) => <ProjectCard project={project} />}
      />
    </Section>
  )
}
