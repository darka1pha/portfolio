import { StaticImageData } from 'next/image';
import NOBAAR from '../../public/images/projects/nobaar.webp';
import BAARIKA from '../../public/images/projects/baarika.webp';
import MOOVIE from '../../public/images/projects/moovie.webp';
import SHOWCASE_3D from '../../public/images/projects/3d-showcase.webp';
import KRIST from '../../public/images/projects/krist.webp';
import PORSAN from '../../public/images/projects/porsan.webp';
import TICKETING from '../../public/images/projects/ticketing.webp';
import SHIPPING from '../../public/images/projects/shipping.webp';
import LUBITAL from '../../public/images/projects/lubital.webp';
import DIAMOND from '../../public/images/projects/diamond.webp';
import NOVA from '../../public/images/projects/nova.webp';
import ZINVO from '../../public/images/projects/zinvo.webp';

export type ProjectDomain =
  | 'Fintech'
  | 'Logistics'
  | 'DevTools'
  | '3D / WebGL'
  | 'Commerce'
  | 'Platform';

export interface Project {
  slug: string;
  title: string;
  category: string;
  domain: ProjectDomain;
  tagline: string;
  description: string;
  role: string;
  features: string[];
  impact?: string;
  tags: string[];
  image: StaticImageData;
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  highlight?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'zinvo',
    title: 'Zinvo',
    category: 'Fintech / Next.js',
    domain: 'Fintech',
    tagline: 'Smart corporate financing, crowdfunding & investor matching platform',
    description:
      'Specialized digital financing infrastructure connecting startups and investee companies directly with venture capital funds, accelerators, and crowdfunding networks across equity fundraising, credit facilities, and private placements with role-based access control.',
    role: 'Frontend Developer',
    features: [
      'Multi-track financing flows covering equity fundraising, credit facilities, crowdfunding, and private placements',
      'Role-based access control (RBAC) separating applicant, investor, and administrative panels',
      'Smart matching workflows aligning company funding requests with institutional investor capacity',
      'Responsive Next.js App Router architecture built with Tailwind CSS and Shadcn / Radix UI primitives',
    ],
    impact: 'Streamlined funding application workflows and reduced institutional review times by 20%.',
    featured: true,
    image: ZINVO,
    tags: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Shadcn UI', 'Radix UI', 'RBAC', 'REST APIs'],
    liveUrl: 'https://zinvo.ir',
    highlight: 'Fintech & Crowdfunding Network',
  },
  {
    slug: 'nova',
    title: 'Nova',
    category: 'DevTools / Next.js 16',
    domain: 'DevTools',
    tagline: 'Extensible Next.js development toolkit, starter scaffolding & production CLI',
    description:
      'High-performance developer toolkit and modular CLI for Next.js applications, offering 18 production starter templates, 19 architectural presets, 35+ composable plugins, Vercel AI SDK integration, multi-ORM data layers, and automated code generation.',
    role: 'Creator & Lead Architect',
    features: [
      '18 production-ready Next.js starter templates and 19 curated architectural presets',
      '35+ composable plugins with Vercel AI SDK integration and multi-ORM data layer support',
      'Automated CLI scaffolding and code generation designed for Turborepo monorepos',
      'Interactive documentation and preset explorer built with Next.js and Tailwind CSS',
    ],
    impact: 'Accelerates Next.js project bootstrapping from days of boilerplate setup to seconds.',
    featured: true,
    image: NOVA,
    tags: ['Next.js 16', 'TypeScript', 'CLI', 'React 19', 'Tailwind CSS', 'Turborepo', 'Developer Tools'],
    liveUrl: 'https://nova.darkalpha.ir',
    githubUrl: 'https://github.com/darka1pha/nova',
    highlight: 'Next.js CLI & Scaffolding Engine',
  },
  {
    slug: 'diamond',
    title: 'Diamond',
    category: 'Logistics / Next.js 16',
    domain: 'Logistics',
    tagline: 'Enterprise port warehousing, cargo depot tracking & container stuffing platform',
    description:
      'Full-scale port warehousing and cargo depot management platform engineered for Almas Tejarat Tav to orchestrate end-to-end bulk cargo intake, weighbridge scaling, moisture tracking, depot code allocation, container stuffing, VGM reporting, and real-time client self-service inventory tracking.',
    role: 'Frontend Architect',
    features: [
      'End-to-end bulk cargo intake, weighbridge scaling, and cargo moisture monitoring for dry-weight calculations',
      'Depot code allocation, container stuffing workflows, and Verified Gross Mass (VGM) reporting',
      'Real-time client self-service inventory tracking dashboards powered by Recharts and Zustand',
      'Strict form and payload validation using React Hook Form and Zod schemas',
    ],
    impact: 'Eliminated manual spreadsheet reconciliation across depot intake and container stuffing operations.',
    featured: true,
    image: DIAMOND,
    tags: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'React 19', 'Zustand', 'Recharts', 'React Hook Form', 'Zod'],
    highlight: 'Port Depo & Warehousing Engine',
  },
  {
    slug: 'railway',
    title: 'Railway Shipping',
    category: 'Logistics / Next.js',
    domain: 'Logistics',
    tagline: 'Enterprise bulk cargo export and railway freight logistics management system',
    description:
      'Mission-critical railway logistics platform engineered for Kaveh Port & Marine Services to manage large-scale bulk cargo export workflows, streamline rail freight manifests, automate dispatch scheduling, and enforce rigorous data validation.',
    role: 'React & Next.js Developer',
    features: [
      'Large-scale bulk cargo export tracking from warehouse receipt to rail dispatch and vessel loading',
      'Automated rail freight manifest generation, loading permits, and dispatch scheduling',
      'Role-based access control (RBAC) across port operators, cargo owners, and shipping agents',
      'Enterprise data tables and complex multi-step forms built with MUI, React Hook Form, and Zod',
    ],
    impact: 'Improved operational visibility and increased cargo workflow efficiency by 75%, saving 20+ hours/week.',
    featured: true,
    image: SHIPPING,
    tags: ['Next.js', 'TypeScript', 'MUI', 'React Hook Form', 'Zod', 'REST APIs'],
    liveUrl: 'https://rail.kms-live.com',
    highlight: 'Enterprise Rail Logistics',
  },
  {
    slug: 'ticketing',
    title: 'Ticketing',
    category: 'Next.js 16 / PWA',
    domain: 'Platform',
    tagline: 'Real-time enterprise issue tracking & PWA incident management system',
    description:
      'Comprehensive internal company support and incident management suite built with Next.js 16 and PWA offline capabilities, delivering real-time ticket dispatching, instant push notifications, multi-tiered escalation workflows, and seamless team collaboration.',
    role: 'Frontend Developer',
    features: [
      'Installable Progressive Web App (PWA) with offline resilience and instant push notifications',
      'Real-time ticket dispatching and live status synchronization via WebSockets',
      'Multi-tiered escalation rules, department routing, and SLA tracking dashboards',
      'Accessible component system built with Shadcn UI and Tailwind CSS',
    ],
    featured: true,
    image: TICKETING,
    tags: ['Next.js 16', 'Shadcn UI', 'Tailwind CSS', 'PWA', 'WebSockets', 'TypeScript'],
    liveUrl: 'https://ticketing.kms-live.com',
    highlight: 'Real-Time PWA & Dispatch',
  },
  {
    slug: 'porsan',
    title: 'Porsan',
    category: 'Next.js / Q&A Platform',
    domain: 'Platform',
    tagline: 'Collaborative knowledge-sharing and expert consultation platform',
    description:
      'Modern community inquiry and consultation portal enabling users to submit public and private questions, connect with verified domain experts, explore categorized solutions with real-time search, and experience rapid optimistic state caching powered by TanStack Query.',
    role: 'Frontend Developer',
    features: [
      'Public and private inquiry flows connecting users with verified domain specialists',
      'Optimistic UI updates, smart background refetching, and caching via TanStack Query',
      'SEO-first Next.js rendering with lazy loading and route-level code splitting',
      'Categorized topic discovery and instant debounced search',
    ],
    impact: 'Improved Lighthouse page performance scores by 20 points through code splitting and lazy loading.',
    featured: true,
    image: PORSAN,
    tags: ['Next.js', 'TanStack Query', 'MUI', 'React Hook Form', 'TypeScript', 'Zod'],
    liveUrl: 'https://porsan.ir',
    highlight: 'Interactive Q&A Engine',
  },
  {
    slug: 'lubital',
    title: 'Lubital Bitumen',
    category: 'Next.js / Global Commerce',
    domain: 'Commerce',
    tagline: 'International bitumen export and commodity trading platform',
    description:
      'Multilingual international commodity export platform engineered for global bitumen trade across Asian, African, and Middle Eastern markets, featuring multi-currency product catalogs, technical grade specifications, international shipping calculators, and dark/light theme localization.',
    role: 'Lead Frontend Developer',
    features: [
      'Bilingual/multilingual internationalized storefront serving Asia, Africa, and Middle East buyers',
      'Dynamic technical specification sheets, multi-currency catalogs, and export shipping calculators',
      'Role-based admin dashboard for managing grades, pricing, and trade inquiries',
      'Accessible Radix UI components with full dark/light theme support',
    ],
    featured: true,
    image: LUBITAL,
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Radix UI', 'TypeScript', 'i18n Localization'],
    liveUrl: 'https://lubitalgc.com',
    highlight: 'Global Export & i18n Platform',
  },
  {
    slug: 'baarika',
    title: 'Baarika',
    category: 'Logistics / Next.js',
    domain: 'Logistics',
    tagline: 'Smart freight and transport fleet management platform',
    description:
      'Enterprise logistics management software enabling real-time cargo tracking, dynamic rate calculators, driver routing telemetry, and intuitive dashboards.',
    role: 'Lead Frontend Developer',
    features: [
      'Automated freight rate calculation based on cargo type, route distance, and vehicle class',
      'Dedicated self-service dashboards for both individual shippers and corporate fleet clients',
      'Real-time shipment tracking and driver routing telemetry views',
      'Type-safe forms and API contracts powered by TypeScript and Zod',
    ],
    impact: 'Increased user engagement by 40% through automated pricing and tailored client dashboards.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Zod'],
    image: BAARIKA,
    featured: true,
    liveUrl: 'https://baarika.com',
    highlight: 'Enterprise Fleet Dashboard',
  },
  {
    slug: 'nobaar',
    title: 'Nobaar',
    category: 'React.js',
    domain: 'Logistics',
    tagline: 'Residential and corporate moving booking platform',
    description:
      'Interactive service booking engine with step-by-step price estimation, address geocoding, moving schedule dispatch, and SMS alerts.',
    role: 'React Developer',
    features: [
      'Multi-step interactive booking funnel with live dynamic pricing based on move complexity',
      'Interactive map integration and address geocoding for origin/destination selection',
      'Real-time moving schedule dispatch and automated SMS status notifications',
      'Refactored modular React architecture for smoother mobile and desktop conversion',
    ],
    impact: 'Increased booking engagement by 30% following UX refactor and dynamic map-based pricing.',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'Context API'],
    image: NOBAAR,
    featured: false,
    liveUrl: 'https://nobaar.com',
    highlight: 'Interactive Booking Funnel',
  },
  {
    slug: '3d-showcase',
    title: '3D WebGL Lab',
    category: 'Three.js / WebGL',
    domain: '3D / WebGL',
    tagline: 'Interactive 3D showcase hub featuring 8 WebGL worlds, physics & GLSL shaders',
    description:
      'A multi-scene 3D creative portfolio and WebGL laboratory built with Next.js, React Three Fiber, Rapier 3D physics, custom GLSL shaders, and GSAP—featuring 8 interactive worlds including Physics Lab, Atmos Flight, MacBook Showcase, Mystic Portal, 3D Cyber Snake, Mecha Robot, Post-FX Studio, and 3D Typography.',
    role: 'Creative Frontend Developer',
    features: [
      '8 interactive 3D worlds: Physics Lab, Atmos Flight, MacBook Showcase, Mystic Portal, 3D Cyber Snake, Mecha Robot, Post-FX Studio, and 3D Typography',
      'Real-time Rapier 3D physics sandbox with gravity presets (Earth, Moon, Zero, Inverted), object spawning, and kinetic shockwave blasts',
      'Custom GLSL shaders, post-processing effects, GLTF/GLB 3D model pipelines, and GSAP camera choreographies',
      'Built-in ⌘K command palette, Web Audio API ambient synth soundscape, and fullscreen 60 FPS experience',
    ],
    tags: ['Next.js', 'Three.js', 'React Three Fiber', 'Rapier Physics', 'GLSL', 'GSAP', 'Tailwind CSS'],
    image: SHOWCASE_3D,
    featured: true,
    liveUrl: 'https://3d.darkalpha.ir',
    highlight: '8 Interactive 3D Worlds',
  },
  {
    slug: 'moovie',
    title: 'Moovie',
    category: 'Next.js',
    domain: 'Platform',
    tagline: 'Next-gen cinematic streaming and discovery portal',
    description:
      'High-performance entertainment discovery engine built on Next.js App Router and React Server Components with instant search, debounce filtering, and streaming metadata.',
    role: 'Frontend Developer',
    features: [
      'React Server Components streaming TMDB movie and TV metadata with fast TTFB',
      'Instant debounced search, genre filtering, and responsive media carousels',
      'Optimized poster/backdrop image pipelines and skeleton loading states',
      'Clean TypeScript architecture with Tailwind CSS',
    ],
    tags: ['Next.js', 'React', 'Server Components', 'TypeScript', 'Tailwind CSS'],
    image: MOOVIE,
    featured: true,
    liveUrl: 'https://moovie.darkalpha.ir',
    highlight: 'Server Component Architecture',
  },
  {
    slug: 'krist-ecommerce',
    title: 'Krist',
    category: 'Full-Stack / Supabase',
    domain: 'Commerce',
    tagline: 'Modern lifestyle and e-commerce shopping experience',
    description:
      'Full-stack e-commerce platform with real-time inventory management, authenticated checkout flows, Supabase PostgreSQL persistence, and instantaneous optimistic cart updates.',
    role: 'Full-Stack Developer',
    features: [
      'Supabase PostgreSQL persistence with database triggers and Row-Level Security',
      'Authenticated user accounts, order history, and optimistic shopping cart updates',
      'Next.js Server Actions and React cache strategies for rapid page loads',
      'Fluid Framer Motion product transitions and responsive storefront layout',
    ],
    impact: 'Improved page-load speed by 20% using Next.js Server Actions and React cache strategies.',
    tags: ['Next.js', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion'],
    image: KRIST,
    featured: true,
    liveUrl: 'https://krist.darkalpha.ir',
    highlight: 'Real-time Supabase Database',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
