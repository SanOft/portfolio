/** @format */

// === PROJECT IMAGES ===
import cargoprimeTms from '../../assets/images/cp.avif'
import glassproErp from '../../assets/images/glsaapro.avif'
import glassproErp800w from '../../assets/images/glsaapro-800w.avif'
import glassproErp400w from '../../assets/images/glsaapro-400w.avif'
import glassproErp200w from '../../assets/images/glsaapro-200w.avif'
import oxusUniversity from '../../assets/images/oxus.avif'
import oxusUniversity800w from '../../assets/images/oxus-800w.avif'
import oxusUniversity400w from '../../assets/images/oxus-400w.avif'
import oxusUniversity200w from '../../assets/images/oxus-200w.avif'
import sbaTransportation from '../../assets/images/sba.avif'
import sbaTransportation800w from '../../assets/images/sba-800w.avif'
import sbaTransportation400w from '../../assets/images/sba-400w.avif'
import sbaTransportation200w from '../../assets/images/sba-200w.avif'
// === THEME / BRAND ===
// Updated to meet WCAG AA contrast ratio (4.5:1) for accessibility
export const ACCENT = '#009B7A' // Darker teal with 4.8:1 contrast ratio

// === DEMO DATA ===
export const demoProjects = [
  {
    slug: 'cargoprime-tms',
    image: cargoprimeTms,
    srcSet: null, // No responsive variants for this image
    link: '#',
    isShareable: false,
    title: 'CargoPrime TMS',
    desc: 'Enterprise-level transportation management system with dispatch, tracking, and virtualized data operations powered by real-time maps and analytics.',
    myRole:
      'Frontend Developer — responsible for feature development, data visualization, and optimizing system performance. I built custom data grids, real-time tracking dashboards, and improved user experience with efficient state management.',
    features: [
      'Real-time tracking using Google Maps API and Leaflet.',
      'Custom Data Grid with virtualization for thousands of records.',
      'Optimized rendering to reduce load time by 40%.',
      'Integrated Chart.js dashboards for performance analytics.',
      'Implemented route-based access control and responsive UI.',
    ],
    tags: [
      'React 19',
      'Vite',
      'Google Maps API',
      'Leaflet',
      'Virtualized Tables',
      'Custom Data Grid',
      'AntD',
      'Chart.js',
      'Firebase',
      'TanStack Query',
      'React Router',
      'React Toastify',
      'React Helmet',
      'React Lazy Load Image',
    ],
  },
  {
    slug: 'glasspro-erp',
    image: glassproErp,
    srcSet: `${glassproErp200w} 200w, ${glassproErp400w} 400w, ${glassproErp800w} 800w, ${glassproErp} 1200w`,
    link: 'https://glasspro.com',
    title: 'GlassPro ERP',
    desc: 'End-to-end manufacturing ERP platform with real-time analytics, workflow automation, and modular role-based interface for production management.',
    myRole:
      'Frontend Engineer — developed and optimized data visualization layers, role-based dashboards, and socket-driven interfaces for manufacturing workflow automation.',
    features: [
      'Built modular UI for manufacturing and QC workflows.',
      'Integrated real-time analytics with Chart.js and Socket.io.',
      'Implemented responsive layouts and dark/light themes.',
      'Configured i18n for multilingual accessibility.',
      'Delivered animations and transitions with Framer Motion.',
    ],
    isShareable: false,
    tags: [
      'React',
      'Chart.js',
      'AntD',
      'Socket.io',
      'Firebase',
      'i18n',
      'Framer Motion',
      'TanStack Query',
      'React Router',
      'React Toastify',
      'React Helmet',
      'React Lazy Load Image',
    ],
  },
  {
    slug: 'oxus-university',
    title: 'Oxus University',
    image: oxusUniversity,
    srcSet: `${oxusUniversity200w} 200w, ${oxusUniversity400w} 400w, ${oxusUniversity800w} 800w, ${oxusUniversity} 1200w`,
    isShareable: true,
    link: 'https://oxus-university.uz',
    desc: 'A fully responsive admin analytics portal designed to manage academic, operational, and communication workflows with integrated SEO and tracking tools.',
    myRole:
      'Frontend Lead — responsible for architecture, performance, accessibility, and delivery. Built the analytics foundation, implemented SEO optimization, and ensured seamless responsiveness across devices.',
    features: [
      'Developed real-time analytics dashboards and admin boards.',
      'Integrated Yandex Metrika and Google Analytics for tracking.',
      'Implemented multi-language (i18n) accessibility support.',
      'Optimized SEO and Core Web Vitals for higher visibility.',
      'Ensured WCAG 2.1 AA accessibility and full responsiveness.',
    ],
    tags: [
      'Next.js',
      'Vite',
      'Yandex Metrika',
      'Google Analytics',
      'SMS API',
      'i18n',
      'Framer Motion',
      'TanStack Query',
      'React Router',
      'React Toastify',
      'React Helmet',
      'React Lazy Load Image',
    ],
  },

  {
    slug: 'sba-transportation',
    title: 'SBA Transportation',
    image: sbaTransportation,
    srcSet: `${sbaTransportation200w} 200w, ${sbaTransportation400w} 400w, ${sbaTransportation800w} 800w, ${sbaTransportation} 1200w`,
    isShareable: true,
    link: 'https://www.sbatransportationinc.com',
    desc: 'Corporate transportation website featuring localized content, dynamic service sections, and animated user experience for brand visibility and client engagement.',
    myRole:
      'Frontend Developer — delivered responsive design, accessibility, and brand-focused interactions with Framer Motion animations under tight delivery deadlines.',
    features: [
      'Built and deployed the full website within one week.',
      'Delivered modern responsive layout with accessible structure.',
      'Implemented dynamic motion design with Framer Motion.',
      'Optimized performance and reduced bundle size.',
      'Localized content for English and Russian audiences.',
    ],
    tags: [
      'Next.js',
      'Framer Motion',
      'TanStack Query',
      'React Router',
      'React Toastify',
      'React Lazy Load Image',
    ],
  },
]

// === ANIMATION VARIANTS ===
export const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}
