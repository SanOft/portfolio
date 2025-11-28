/** @format */

import { Section } from '../../shared/ui'
import { InfiniteCarousel } from '../../widgets/infinite-carousel'
import { TestimonialCard } from '../../features/testimonial-card'
import cargoPrimeCorp from '../../assets/images/cp-logo.avif'
import glassPro from '../../assets/images/glass-pro-logo.avif'
import oxusUniversity from '../../assets/images/ox.avif'
import digitalOne from '../../assets/images/saydullo.avif'
import sbaTransportation from '../../assets/images/sba-logo.avif'
import khamza from '../../assets/images/khamza.avif'
const testimonials = [
  {
    quote:
      'Sanjar completely redefined our logistics platform. His optimization and real-time map integrations cut load times by over 40%, significantly improving both performance and user satisfaction.',
    author: 'CEO, CargoPrime Corp',
    image: cargoPrimeCorp,
  },
  {
    quote:
      'Partnering with Sanjar on our ERP system was transformative. He engineered advanced data visualizations and role-based workflows that power thousands of operations daily. His technical depth and architectural precision stand out.',
    author: 'CTO, GlassPro',
    image: glassPro,
  },
  {
    quote:
      'Sanjar built our university admin portal with an exceptional focus on analytics and SEO. Thanks to his optimization and integration of Yandex Metrika, the system now serves more than 1,000 users seamlessly every day.',
    author: 'IT Director, Oxus University',
    image: oxusUniversity,
  },
  {
    quote:
      'As a team lead, Sanjar continuously raises our engineering standards. He mentors developers, enforces code quality, and has implemented accessibility and CI/CD pipelines that elevated our entire development process.',
    author: 'CTO, Digital One LLC',
    image: digitalOne,
  },
  {
    quote:
      'Sanjar delivered our transportation website in record time with outstanding visual polish. His attention to motion design, performance, and accessibility exceeded every expectation',
    author: 'CEO, SBA Transportation',
    image: sbaTransportation,
  },
  {
    quote:
      'I’ve had the pleasure of working with Sanjar at CargoPrime and now at Digital One. His technical depth, clean architecture decisions, and strong sense of ownership consistently elevate the entire frontend team. He’s not just a developer — he’s a driving force for quality and innovation.',
    author: 'Team Lead | Backend Developer, Digital One LLC',
    image: khamza,
  },
]

export function Testimonials() {
  return (
    <Section id='testimonials' title='Testimonials' subtitle='What people say'>
      <InfiniteCarousel
        items={testimonials}
        render={(testimonial) => <TestimonialCard testimonial={testimonial} />}
      />
    </Section>
  )
}
