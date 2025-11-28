/** @format */

import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  ExternalLink,
} from 'lucide-react'
import { ACCENT } from '../../shared/config/constants'

export function ResumeContent() {
  const experience = [
    {
      title: 'Senior Frontend Developer',
      company: 'CargoPrime Corp',
      location: 'Tashkent, Uzbekistan',
      period: '2021 - Present',
      responsibilities: [
        'Led the front-end architecture and development of a Transport Management System (TMS) for a U.S.-based logistics company, digitizing workflows for over 500 dispatchers and drivers.',
        'Optimized React/Vite architecture, implementing code-splitting and lazy-loading strategies that reduced average page load times by 30 % and increased user engagement by 25 %',
        'Integrated real-time vehicle tracking and analytics using Google Maps API, improving dispatch response time by 20 %',
        'Developed a modular UI component library with Ant Design + Styled-Components, reducing repetitive interface work by 35 %.',
        'Mentored and supervised a team of four frontend engineers, standardizing coding practices and accelerating feature delivery velocity by 40 %.',
        'Partnered with backend and QA teams in Agile sprints to enhance API stability and cut frontend bug rates by approximately 20 %',
      ],
    },
    {
      title: 'Frontend Team Lead',
      company: 'Digital One LLC',
      location: 'Tashkent, Uzbekistan',
      period: '2021 - Present',
      responsibilities: [
        'Delivered GlassPro ERP System for a door- and window-manufacturing firm, automating order tracking and logistics processes, reducing manual data entry by 50 %.',
        'Built the Oxus University Web Platform with an integrated admin dashboard and analytics (Yandex Metrica + Google Analytics), increasing website traffic by 20 %',
        'Developed the SBA Transportation Inc. website with automated Google Docs integration for content updates and achieved top-three local SEO ranking',
      ],
    },
    {
      title: 'Frontend Developer',
      company: 'Freelance',
      location: 'Remote',
      period: '2020 - 2021',
      responsibilities: [
        'Delivered 4+ web applications for clients across various industries',
        'Specialized in React, Next.js, and modern JavaScript ecosystem',
        'Integrated RESTful APIs and GraphQL endpoints',
        'Implemented responsive designs with Tailwind CSS and styled-components',
      ],
    },
  ]

  const education = [
    {
      degree: 'Bachelor of Informatics and Information Technology',
      institution: 'Tashkent State University of Economy',
      period: '2017 - 2021',
      details: 'Focus on Informatics and Information Technology',
    },
    {
      degree: 'Bachelor of English Philology',
      institution: 'Uzbekistan State University of World Languages',
      period: '2001 - 2005',
      details: 'Focus on English Language and Literature',
    },
  ]
  const certificates = [
    {
      title: 'The Complete JavaScript Course 2025: From Zero to Expert',
      institution: 'Udemy',
      period: '2025',
    },
    {
      title: 'The Complete Web Development Bootcamp',
      institution: 'Udemy',
      period: '2024',
    },
    {
      title: 'Full Stack Developer',
      institution: 'PDP Academy in Tashkent',
      period: '2019 - 2020',
    },
  ]

  const skills = {
    'Languages & Frameworks': [
      'JavaScript (ES6+)',
      'React',
      'Next.js',
      'Vite',
      'Node.js(basic)',
      'TanStack Query',
    ],
    'UI/UX': [
      'Ant Design',
      'Tailwind CSS',
      'Styled Components',
      'Framer Motion',
      'Responsive Design',
    ],
    'Tools & Libraries': [
      'React Query',
      'Chart.js',
      'Google Maps API',
      'React Router',
      'Leaflet',
      'Trimble Map',
      'Agile/Scrum Methodology',
      'Jira',
    ],
    Development: [
      'Git',
      'Bitbucket',
      'Webpack',
      'ESLint',
      'Prettier',
      'Feature-Sliced Design',
      'Atomic Design',
    ],
    Other: [
      'RESTful APIs',
      'Axios',
      'Fetch API',
      'Accessibility (a11y)',
      'Performance Optimization',
      'Code Review',
      'Yandex Metrika',
      'Google Analytics',
      'Firebase',
      'Socket.io',
      'WebSockets',
      'Web Worker',
    ],
  }

  return (
    <div className='mx-auto max-w-4xl'>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='mb-8 text-center'
      >
        <h1 className='text-4xl font-bold text-zinc-100'>Sanjar Juraev</h1>
        <p className='mt-2 text-xl text-zinc-400'>Senior Frontend Developer</p>

        <div className='mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-zinc-400'>
          <a
            href='mailto:sanjar.juraev0409@gmail.com'
            className='inline-flex items-center gap-2 hover:text-zinc-200'
            aria-label='Email to Sanjar Juraev: sanjar.juraev0409@gmail.com'
            title='Email to Sanjar Juraev'
          >
            <Mail className='h-4 w-4' style={{ color: ACCENT }} />
            sanjar.juraev0409@gmail.com
          </a>
          <a
            href='tel:+998884615500'
            className='inline-flex items-center gap-2 hover:text-zinc-200'
            aria-label='Call to Sanjar Juraev: +998 88 461 55 00'
            title='Call to Sanjar Juraev'
          >
            <Phone className='h-4 w-4' style={{ color: ACCENT }} />
            +998 88 461 55 00
          </a>
          <span className='inline-flex items-center gap-2'>
            <MapPin className='h-4 w-4' style={{ color: ACCENT }} />
            Tashkent, Uzbekistan
          </span>
        </div>

        <div className='mt-3 flex items-center justify-center gap-4 text-sm'>
          <a
            href='https://www.linkedin.com/in/sanjar-juraev-7862671b3/'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 hover:underline'
            style={{ color: ACCENT }}
            aria-label='Go to LinkedIn of Sanjar Juraev'
            title='Go to LinkedIn of Sanjar Juraev'
          >
            <Linkedin className='h-4 w-4' />
            LinkedIn
          </a>
          <a
            href='https://t.me/softwre_engineer'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 hover:underline'
            style={{ color: ACCENT }}
            aria-label='Go to Telegram of Sanjar Juraev'
            title='Go to Telegram of Sanjar Juraev'
          >
            <ExternalLink className='h-4 w-4' />
            Telegram
          </a>
        </div>
      </motion.div>

      {/* Summary */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className='mb-8'
      >
        <h2 className='mb-3 text-2xl font-bold text-zinc-100 flex items-center gap-2'>
          <span style={{ color: ACCENT }}>▮</span>
          Professional Summary
        </h2>
        <p className='text-sm leading-relaxed text-zinc-300'>
          Senior Frontend Engineer with 4+ years of experience in building and
          scaling high-performance web applications using React (19), Vite, and
          modern JavaScript frameworks. Proven track record developing
          enterprise systems across logistics, manufacturing, and education
          sectors serving 1,000 + users. Delivered measurable results by
          reducing load times by 30 %, increasing feature delivery speed by 40
          %, and mentoring teams toward clean, accessible, and maintainable UI
          solutions. Skilled in end-to-end frontend architecture, performance
          optimization, and team leadership within Agile environments.
        </p>
      </motion.section>

      {/* Experience */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className='mb-8'
      >
        <h2 className='mb-4 text-2xl font-bold text-zinc-100 flex items-center gap-2'>
          <span style={{ color: ACCENT }}>▮</span>
          Work Experience
        </h2>
        <div className='space-y-6'>
          {experience.map((job, index) => (
            <div
              key={index}
              className='rounded-xl border border-zinc-800/70 bg-zinc-900/40 p-5'
            >
              <div className='mb-3 flex flex-wrap items-start justify-between gap-2'>
                <div>
                  <h3 className='text-lg font-semibold text-zinc-100'>
                    {job.title}
                  </h3>
                  <p className='text-sm' style={{ color: ACCENT }}>
                    {job.company}
                  </p>
                </div>
                <div className='text-right text-sm text-zinc-400'>
                  <p>{job.period}</p>
                  <p>{job.location}</p>
                </div>
              </div>
              <ul className='space-y-2 text-sm text-zinc-300'>
                {job.responsibilities.map((resp, idx) => (
                  <li key={idx} className='flex gap-2'>
                    <span style={{ color: ACCENT }}>•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Certificates */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className='mb-8'
      >
        <h2 className='mb-4 text-2xl font-bold text-zinc-100 flex items-center gap-2'>
          <span style={{ color: ACCENT }}>▮</span>
          Certificates
        </h2>
        <div className='space-y-4'>
          {certificates.map((cert, index) => (
            <div
              key={index}
              className='rounded-xl border border-zinc-800/70 bg-zinc-900/40 p-5'
            >
              <div className='flex flex-wrap items-start justify-between gap-2'>
                <div>
                  <h3 className='text-lg font-semibold text-zinc-100'>
                    {cert.title}
                  </h3>
                  <p className='text-sm' style={{ color: ACCENT }}>
                    {cert.institution}
                  </p>
                </div>
                <p className='text-sm text-zinc-400'>{cert.period}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Education */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className='mb-8'
      >
        <h2 className='mb-4 text-2xl font-bold text-zinc-100 flex items-center gap-2'>
          <span style={{ color: ACCENT }}>▮</span>
          Education
        </h2>
        <div className='space-y-4'>
          {education.map((edu, index) => (
            <div
              key={index}
              className='rounded-xl border border-zinc-800/70 bg-zinc-900/40 p-5'
            >
              <div className='flex flex-wrap items-start justify-between gap-2'>
                <div>
                  <h3 className='text-lg font-semibold text-zinc-100'>
                    {edu.degree}
                  </h3>
                  <p className='text-sm' style={{ color: ACCENT }}>
                    {edu.institution}
                  </p>
                  <p className='mt-1 text-sm text-zinc-400'>{edu.details}</p>
                </div>
                <p className='text-sm text-zinc-400'>{edu.period}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Skills */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className='mb-8'
      >
        <h2 className='mb-4 text-2xl font-bold text-zinc-100 flex items-center gap-2'>
          <span style={{ color: ACCENT }}>▮</span>
          Technical Skills
        </h2>
        <div className='grid gap-4 sm:grid-cols-2'>
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className='rounded-xl border border-zinc-800/70 bg-zinc-900/40 p-4'
            >
              <h3
                className='mb-2 text-sm font-semibold'
                style={{ color: ACCENT }}
              >
                {category}
              </h3>
              <div className='flex flex-wrap gap-2'>
                {items.map((skill) => (
                  <span
                    key={skill}
                    className='rounded-full px-3 py-1 text-xs text-zinc-300'
                    style={{
                      border: `1px solid ${ACCENT}40`,
                      backgroundColor: `${ACCENT}1A`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Additional Info */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className='rounded-xl border border-zinc-800/70 bg-zinc-900/40 p-5'
      >
        <h2 className='mb-3 text-lg font-bold text-zinc-100 flex items-center gap-2'>
          <span style={{ color: ACCENT }}>▮</span>
          Additional Information
        </h2>
        <div className='grid gap-3 text-sm sm:grid-cols-2'>
          <div>
            <h3 className='font-semibold text-zinc-200'>Languages</h3>
            <p className='text-zinc-400'>
              English (B2), Uzbek (Native), Russian (B2)
            </p>
          </div>
          <div>
            <h3 className='font-semibold text-zinc-200'>Interests</h3>
            <p className='text-zinc-400'>
              Open Source, Web Performance, UI/UX Design,
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
