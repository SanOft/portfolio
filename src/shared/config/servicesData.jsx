/** @format */

import { DraftingCompass, Blocks, Map, UserStar } from 'lucide-react'
import { ACCENT } from './constants'

export const services = [
  {
    slug: 'frontend-architecture',
    title: 'Frontend Architecture',
    text: 'React 19 + Vite, perf budgets, accessibility,  Feature-Sliced Design, Atomic Design',
    icon: <DraftingCompass className='h-4 w-4' style={{ color: ACCENT }} />,
    general:
      'Modern enterprise UIs demand predictable growth, fast delivery, and long-term maintainability. My architecture blends React 19 + Vite for speed, Feature-Sliced Design (FSD) for domain boundaries, and Atomic Design for a consistent, reusable UI system. Accessibility (WCAG 2.1 AA), security (HTTPS, token hygiene, XSS sanitization), and performance budgets are treated as first-class concerns—designed in, not bolted on.',
    howIDo: [
      'React 19 + Vite baseline: ES module dev server, fast HMR, route/feature code-splitting, manualChunks for vendor isolation.',
      'FSD for domain-driven modules: app/processes/pages/features/entities/shared with public APIs and strict import rules.',
      'Atomic inside features: atoms → molecules → organisms for UI granularity and design-system reuse.',
      'A11y as architecture: semantic HTML, keyboard parity, focus management, ARIA patterns, Lighthouse CI gates.',
      'Perf discipline: lazy routes, prefetch on intent, memoization, stable callbacks, virtualization for heavy lists.',
      'Security: HTTPS-only Axios, CSRF/authorization headers, input sanitization, guarded routes, minimal client state.',
    ],
    highlights: [
      'Build time: ~90s → ~20s after Vite',
      'Initial bundle: −30–35% via split routes/features',
      'A11y scores: 68 → 95+ (Lighthouse)',
      'Onboarding: ~40% faster due to predictable structure',
    ],
    snippets: [
      {
        label: 'vite.config.js',
        lang: 'js',
        code: "import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\nexport default defineConfig({\n  plugins: [react()],\n  build: {\n    chunkSizeWarningLimit: 1200,\n    rollupOptions: {\n      output: { manualChunks: { vendor: ['react','react-dom','antd'] } }\n    }\n  }\n});",
      },
      {
        label: 'FSD + Atomic layout',
        lang: 'txt',
        code: 'src/\n ├─ app/\n ├─ processes/\n ├─ pages/\n ├─ features/\n │   └─ shipments/\n │       ├─ model/\n │       ├─ lib/\n │       └─ ui/\n │           ├─ atoms/\n │           ├─ molecules/\n │           └─ organisms/\n ├─ entities/\n └─ shared/',
      },
      {
        label: 'Create Shipment (feature API + UI)',
        lang: 'jsx',
        code: '/* model */\nimport { useMutation } from \'@tanstack/react-query\';\nimport { api } from \'@/shared/api\';\nexport const useCreateShipment = () => useMutation((payload) => api.post(\'/shipments\', payload));\n\n/* ui */\nimport { Input, Button } from \'@/shared/ui\';\nexport const CreateShipmentForm = () => {\n  const { mutate, isPending } = useCreateShipment();\n  return (\n    <form onSubmit={(e)=>{e.preventDefault(); const fd=new FormData(e.currentTarget); mutate(Object.fromEntries(fd));}}>\n      <Input name="origin" label="Origin" />\n      <Input name="destination" label="Destination" />\n      <Button aria-label="Create shipment" htmlType="submit" loading={isPending}>Create</Button>\n    </form>\n  );\n};',
      },
    ],
    tags: [
      'React 19',
      'Vite',
      'FSD',
      'Atomic Design',
      'A11y',
      'Performance',
      'Security',
    ],
  },
  {
    slug: 'ui-engineering',
    title: 'UI Engineering',
    text: 'AntD/styled‑components, charts, virtualized tables, lazy loading, complex forms.',
    icon: <Blocks className='h-4 w-4' style={{ color: ACCENT }} />,
    general:
      'UI engineering turns product intent into fast, accessible, reliable interactions. At scale, the craft is about systems: consistent components, smart rendering, graceful error states, and form experiences that remain responsive under heavy data.',
    howIDo: [
      'Design system: Ant Design 5 baseline themed via styled-components (tokens, dark/light, density).',
      'Render economy: memoized components, stable handlers, React 19 compiler-friendly patterns.',
      'Virtualized data: react-virtuoso for 10k–100k rows with sticky headers and server pagination.',
      'Lazy everything heavy: charts/modals/routes via React.lazy + Suspense.',
      'Forms at scale: React Hook Form + AntD Form hybrid (controlled where needed), schema validation, async rules.',
      'Resilient UX: skeletons, optimistic updates with rollback, toasts, empty/error/retry states.',
    ],
    highlights: [
      'Scroll latency < 4ms with virtualization',
      'Bundle −35% via lazy charts/routes',
      'A11y > 95 (Lighthouse) across core flows',
    ],
    snippets: [
      {
        label: 'Themed AntD button',
        lang: 'jsx',
        code: "import styled from 'styled-components';\nimport { Button as AntButton } from 'antd';\nexport const PrimaryButton = styled(AntButton)`\n  background: ${({ theme }) => theme.colors.primary};\n  border-radius: 10px;\n  font-weight: 500;\n  &:hover { opacity: .9; }\n`;",
      },
      {
        label: 'Virtualized table',
        lang: 'jsx',
        code: "import { Virtuoso } from 'react-virtuoso';\nimport { memo } from 'react';\nconst Row = memo((item) => /* render cells */);\nexport const ShipmentsList = ({ data }) => (\n  <Virtuoso data={data} itemContent={(i, item) => <Row key={item.id} {...item} />} />\n);",
      },
      {
        label: 'Lazy analytics panel',
        lang: 'jsx',
        code: "const AnalyticsPanel = React.lazy(() => import('./AnalyticsPanel'));\n<Suspense fallback={<Skeleton active/>}>\n  <AnalyticsPanel />\n</Suspense>;",
      },
      {
        label: 'Hybrid form',
        lang: 'jsx',
        code: 'import { useForm, Controller } from \'react-hook-form\';\nimport { Form, Input, Button } from \'antd\';\nconst { control, handleSubmit } = useForm();\n<Form onFinish={handleSubmit(console.log)}>\n  <Controller name="email" control={control} render={({ field }) => <Input {...field} placeholder="Email"/>} />\n  <Button htmlType="submit" aria-label="Submit form" title="Submit form">Submit</Button>\n</Form>;',
      },
    ],
    tags: [
      'AntD 5',
      'styled-components',
      'React Query',
      'React-Virtuoso',
      'Chart.js',
      'React Hook Form',
    ],
  },
  {
    slug: 'maps-and-data-viz',
    title: 'Maps & Data Viz',
    text: 'Google Maps, Leaflet, Trimble Map, Chart.js dashboards, telemetry & clustering.',
    icon: <Map className='h-4 w-4' style={{ color: ACCENT }} />,
    general:
      'Geospatial UIs and dashboards turn telemetry into decisions. Effective systems stream live data, render thousands of points smoothly, and present layered insights (routes, clusters, KPIs) without cognitive overload.',
    howIDo: [
      'Map engines by context: Google Maps for routing/geocoding, Leaflet for lightweight tiles, Trimble for trucking constraints.',
      'Live telemetry: WebSocket/SSE with React Query cache; diffing updates and interpolating motion.',
      'Clustering & heatmaps: supercluster + canvas overlays; conditional rendering by zoom level.',
      'Dashboards: Chart.js + datalabels with shared theme tokens; drill-down from map → table → details.',
      'Perf: debounced viewport queries, workerized geo ops, windowing for markers, cleanup on unmount.',
    ],
    highlights: [
      'Map TTI 4.2s → 1.5s after virtualization',
      '~60 FPS with 1000+ active markers',
      'Faster dispatcher action time (live alerts + KPIs)',
    ],
    snippets: [
      {
        label: 'Leaflet base with markers',
        lang: 'jsx',
        code: "import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';\n<MapContainer center={[40.3,-74.2]} zoom={7} style={{height:'100vh'}}>\n  <TileLayer url=\"https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png\" />\n  {vehicles.map(v => (\n    <Marker key={v.id} position={[v.lat, v.lng]}>\n      <Popup><strong>{v.name}</strong><br/>Speed: {v.speed} km/h</Popup>\n    </Marker>\n  ))}\n</MapContainer>;",
      },
      {
        label: 'React Query telemetry',
        lang: 'js',
        code: "import { useQuery } from '@tanstack/react-query';\nexport const useFleet = () => useQuery({\n  queryKey: ['fleet'],\n  queryFn: fetchFleet,\n  refetchInterval: 5000\n});",
      },
      {
        label: 'Supercluster basics',
        lang: 'js',
        code: "import supercluster from 'supercluster';\nconst idx = supercluster({ radius: 60, maxZoom: 16 }).load(points);\nconst clusters = idx.getClusters(bbox, zoom);",
      },
      {
        label: 'KPI bar (Chart.js)',
        lang: 'jsx',
        code: "import { Bar } from 'react-chartjs-2';\n<Bar data={{ labels:['Distance','Idle','Deliveries'], datasets:[{ data:[2400,300,85] }] }} options={{ responsive:true, plugins:{ legend:{ display:false } } }} />",
      },
    ],
    tags: [
      'Google Maps',
      'Leaflet',
      'Trimble Maps',
      'React Query',
      'Supercluster',
      'Chart.js',
    ],
  },
  {
    slug: 'team-leadership',
    title: 'Team Leadership',
    text: 'Code reviews, mentoring, Performance optimization, a11y & testing culture.',
    icon: <UserStar className='h-4 w-4' style={{ color: ACCENT }} />,
    general:
      'Great teams ship great products consistently. Leadership is creating conditions where clean code, performance, and accessibility become default outcomes—through standards, mentoring, and feedback loops measured in CI.',
    howIDo: [
      'Reviews that teach: architectural feedback, naming/API contracts, perf notes with profiler screenshots.',
      'Perf culture: CI size checks, render thresholds, bundle analyze scripts; flags for risky features.',
      'A11y & testing gates: RTL/Jest unit + Cypress E2E + Lighthouse/axe in CI; keyboard checks on core flows.',
      'Mentorship: weekly FE syncs, pair sessions, ADRs, growth plans; encourage autonomy with clear guardrails.',
      'Release hygiene: semantic commits, conventional changelogs, PR templates, feature flags, staged rollouts.',
    ],
    highlights: [
      'Review velocity: +40% faster merges',
      'Regression rate: −60% after CI tests',
      'A11y: WCAG 2.1 AA on key screens',
      'Zero rollbacks across last 6 major releases',
    ],
    snippets: [
      {
        label: 'Review hint (prevent re-renders)',
        lang: 'jsx',
        code: 'const total = useMemo(() => calculateTotal(data), [data]);',
      },
      {
        label: 'CI scripts',
        lang: 'json',
        code: '{\n  "scripts": {\n    "lint": "eslint .",\n    "test": "jest",\n    "test:e2e": "cypress run",\n    "test:a11y": "lighthouse-ci",\n    "analyze": "vite-bundle-visualizer"\n  }\n}',
      },
      {
        label: 'Commit convention',
        lang: 'txt',
        code: 'feat(shipments): add optimistic update for creation\nfix(ui): prevent double submit on Enter\nperf(table): virtualize shipment rows',
      },
    ],
    tags: [
      'Code Reviews',
      'Mentoring',
      'CI/CD',
      'A11y',
      'Testing',
      'Performance',
    ],
  },
]
