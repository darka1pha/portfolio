import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/lib/constants/projects';
import { FadeIn, SectionHeading } from '@/components/animations';
import ProjectCard from '@/components/shared/project-card';

export default function ProjectsSection() {
  const featuredProjects = PROJECTS.filter((project) => project.featured).slice(
    0,
    4
  );

  return (
    <section className='py-20 md:py-28 relative' id='projects'>
      <div className='flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6'>
        <SectionHeading
          eyebrow='Featured Creations'
          title='Selected Web Applications &'
          highlightText='Digital Works'
          description='A spotlight on key applications showcasing real-world performance, enterprise logistics, fintech, and full-stack integration.'
          className='mb-0 md:mb-0'
        />

        <FadeIn delay={0.2}>
          <Link
            href='/works'
            className='inline-flex items-center gap-2 text-sm font-bold tracking-wide text-teal-400 hover:text-teal-300 transition-colors uppercase whitespace-nowrap'
          >
            <span>VIEW ALL PROJECTS</span>
            <ArrowRight size={18} />
          </Link>
        </FadeIn>
      </div>

      {/* Projects Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
        {featuredProjects.map((project, index) => (
          <FadeIn key={project.slug} delay={0.1 * index}>
            <ProjectCard project={project} variant='featured' />
          </FadeIn>
        ))}
      </div>

      {/* Bottom CTA */}
      <FadeIn delay={0.4} className='mt-12 text-center'>
        <Link
          href='/works'
          className='inline-flex items-center gap-2 px-8 py-3.5 rounded-full glass-panel text-white font-semibold text-sm hover:border-teal-500/40 hover:text-teal-300 transition-all active:scale-95'
        >
          <span>Explore All {PROJECTS.length} Architectural Works</span>
          <ArrowRight size={16} />
        </Link>
      </FadeIn>
    </section>
  );
}
