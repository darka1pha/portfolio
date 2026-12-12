import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Layers,
  Sparkles,
  User,
} from 'lucide-react';
import { PROJECTS, getProjectBySlug } from '@/lib/constants/projects';
import { SITE_URL } from '@/lib/constants/navigation';
import { FadeIn, CardSpotlight } from '@/components/animations';
import ProjectCard from '@/components/shared/project-card';
import ProjectImagePreview from '@/components/works/ProjectImagePreview';
import CaseStudyKeyboardNav from '@/components/works/CaseStudyKeyboardNav';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: `${project.title} — ${project.category}`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Abolfazl Omrani`,
      description: project.tagline,
      url: `${SITE_URL}/works/${project.slug}`,
      type: 'article',
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const relatedProjects = PROJECTS.filter(
    (p) => p.slug !== project.slug && p.domain === project.domain
  ).slice(0, 2);

  return (
    <div className='py-6 sm:py-10 space-y-12 sm:space-y-16'>
      <CaseStudyKeyboardNav
        prevSlug={prevProject.slug}
        nextSlug={nextProject.slug}
      />

      {/* Back Link */}
      <FadeIn delay={0.05} animateDirectly>
        <Link
          href={`/works?domain=${encodeURIComponent(project.domain)}`}
          className='inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-teal-400 transition-colors'
        >
          <ArrowLeft size={14} />
          <span>Back to Works ({project.domain})</span>
        </Link>
      </FadeIn>

      {/* Header */}
      <FadeIn delay={0.1} animateDirectly>
        <div className='space-y-5 max-w-4xl'>
          <div className='flex flex-wrap items-center gap-2.5'>
            <span className='px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-teal-500/10 text-teal-400 border border-teal-500/25'>
              {project.category}
            </span>
            {project.highlight && (
              <span className='px-3 py-1 rounded-full text-xs font-mono font-medium bg-white/5 text-zinc-300 border border-white/10'>
                {project.highlight}
              </span>
            )}
          </div>

          <h1 className='text-3xl sm:text-5xl font-extrabold tracking-tight text-white'>
            {project.title}
          </h1>

          <p className='text-base sm:text-xl text-teal-300/90 font-mono'>
            {project.tagline}
          </p>

          {/* Action Buttons */}
          <div className='flex flex-wrap items-center gap-3 pt-2'>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-500 text-black font-bold text-sm hover:bg-teal-400 transition-all hover:shadow-lg hover:shadow-teal-500/25 active:scale-95'
              >
                <span>Visit Live Site</span>
                <ArrowUpRight size={16} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 px-6 py-3 rounded-full glass-panel text-zinc-200 font-semibold text-sm hover:text-white hover:border-white/20 transition-all active:scale-95'
              >
                <Github size={16} />
                <span>Source Code</span>
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <span className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-zinc-400 text-xs font-mono font-medium border border-white/10'>
                Private Enterprise Deployment
              </span>
            )}
          </div>
        </div>
      </FadeIn>

      {/* Browser-Framed Interactive Hero Preview */}
      <FadeIn delay={0.15} animateDirectly>
        <ProjectImagePreview
          image={project.image}
          blurDataURL={project.blurDataURL}
          title={project.title}
          liveUrl={project.liveUrl}
        />
      </FadeIn>

      {/* KPI Metrics Strip */}
      {project.metrics.length > 0 && (
        <FadeIn delay={0.18}>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
            {project.metrics.map((metric) => (
              <CardSpotlight
                key={metric.label}
                className='p-5 border border-white/10 hover:border-teal-500/30'
              >
                <div className='text-2xl sm:text-3xl font-extrabold text-teal-400 font-mono tracking-tight'>
                  {metric.value}
                </div>
                <div className='text-xs text-zinc-400 uppercase tracking-wider mt-1 font-medium'>
                  {metric.label}
                </div>
              </CardSpotlight>
            ))}
          </div>
        </FadeIn>
      )}

      {/* Overview & Meta Grid */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
        <div className='lg:col-span-8 space-y-8'>
          <FadeIn delay={0.2}>
            <CardSpotlight className='p-6 sm:p-8 border border-white/10 space-y-4'>
              <h2 className='text-xl sm:text-2xl font-bold text-white'>
                Project Overview
              </h2>
              <p className='text-sm sm:text-base text-zinc-300 leading-relaxed'>
                {project.description}
              </p>
              {project.impact && (
                <div className='mt-4 p-4 rounded-2xl bg-teal-500/10 border border-teal-500/25 flex items-start gap-3'>
                  <Sparkles
                    size={18}
                    className='text-teal-400 shrink-0 mt-0.5'
                  />
                  <div>
                    <div className='text-xs font-mono font-semibold uppercase tracking-wider text-teal-400 mb-0.5'>
                      Measurable Impact
                    </div>
                    <p className='text-sm text-zinc-200'>{project.impact}</p>
                  </div>
                </div>
              )}
            </CardSpotlight>
          </FadeIn>

          {/* 4-Step Architecture & Workflow Pipeline */}
          {project.workflow.length > 0 && (
            <FadeIn delay={0.22}>
              <CardSpotlight className='p-6 sm:p-8 border border-white/10 space-y-6'>
                <div>
                  <span className='text-xs font-mono uppercase tracking-widest text-teal-400'>
                    System Flow
                  </span>
                  <h2 className='text-xl sm:text-2xl font-bold text-white mt-1'>
                    Architecture &amp; User Workflow
                  </h2>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                  {project.workflow.map((item, idx) => (
                    <div
                      key={item.step}
                      className='p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-teal-500/30 transition-colors'
                    >
                      <div className='flex items-center gap-2.5 mb-2'>
                        <span className='px-2 py-0.5 rounded-md bg-teal-500/15 border border-teal-500/30 text-[11px] font-mono font-bold text-teal-300'>
                          0{idx + 1}
                        </span>
                        <h3 className='text-sm font-bold text-white'>
                          {item.step}
                        </h3>
                      </div>
                      <p className='text-xs text-zinc-400 leading-relaxed'>
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </CardSpotlight>
            </FadeIn>
          )}

          <FadeIn delay={0.25}>
            <CardSpotlight className='p-6 sm:p-8 border border-white/10 space-y-5'>
              <h2 className='text-xl sm:text-2xl font-bold text-white'>
                Key Architecture &amp; Features
              </h2>
              <ul className='space-y-3'>
                {project.features.map((feature, index) => (
                  <li
                    key={index}
                    className='flex items-start gap-3 text-sm sm:text-base text-zinc-300 leading-relaxed'
                  >
                    <CheckCircle2
                      size={18}
                      className='text-teal-400 shrink-0 mt-0.5'
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardSpotlight>
          </FadeIn>
        </div>

        {/* Sidebar Details */}
        <div className='lg:col-span-4 space-y-6 lg:sticky lg:top-28'>
          <FadeIn delay={0.2}>
            <div className='glass-panel rounded-2xl p-6 border border-white/10 space-y-5'>
              <div className='flex items-center gap-3'>
                <div className='w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0'>
                  <User size={16} />
                </div>
                <div>
                  <div className='text-xs text-zinc-500 uppercase tracking-wider'>
                    Role
                  </div>
                  <div className='text-sm font-semibold text-white'>
                    {project.role}
                  </div>
                </div>
              </div>

              <div className='flex items-center gap-3 pt-4 border-t border-white/5'>
                <div className='w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0'>
                  <Layers size={16} />
                </div>
                <div>
                  <div className='text-xs text-zinc-500 uppercase tracking-wider'>
                    Domain
                  </div>
                  <div className='text-sm font-semibold text-white'>
                    {project.domain}
                  </div>
                </div>
              </div>

              <div className='pt-4 border-t border-white/5'>
                <div className='text-xs text-zinc-500 uppercase tracking-wider mb-3'>
                  Technology Stack
                </div>
                <div className='flex flex-wrap gap-1.5'>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className='px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-white/5 text-zinc-200 border border-white/10'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Previous / Next Case Study Navigation */}
      <FadeIn delay={0.25}>
        <nav
          aria-label='Case study pagination'
          className='grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10'
        >
          <Link
            href={`/works/${prevProject.slug}`}
            className='glass-panel rounded-2xl p-5 border border-white/10 hover:border-teal-500/40 transition-all group flex items-center justify-between gap-4'
          >
            <div className='flex items-center gap-3 min-w-0'>
              <ArrowLeft
                size={18}
                className='text-zinc-500 group-hover:text-teal-400 group-hover:-translate-x-1 transition-all shrink-0'
              />
              <div className='min-w-0'>
                <div className='text-[11px] font-mono uppercase tracking-wider text-zinc-500'>
                  Previous Project · ←
                </div>
                <div className='text-base font-bold text-white group-hover:text-teal-400 transition-colors truncate'>
                  {prevProject.title}
                </div>
                <div className='text-xs text-zinc-400 truncate'>
                  {prevProject.category}
                </div>
              </div>
            </div>
          </Link>

          <Link
            href={`/works/${nextProject.slug}`}
            className='glass-panel rounded-2xl p-5 border border-white/10 hover:border-teal-500/40 transition-all group flex items-center justify-between gap-4 sm:text-right'
          >
            <div className='flex items-center justify-between sm:justify-end gap-3 w-full min-w-0'>
              <div className='min-w-0'>
                <div className='text-[11px] font-mono uppercase tracking-wider text-zinc-500'>
                  → · Next Project
                </div>
                <div className='text-base font-bold text-white group-hover:text-teal-400 transition-colors truncate'>
                  {nextProject.title}
                </div>
                <div className='text-xs text-zinc-400 truncate'>
                  {nextProject.category}
                </div>
              </div>
              <ArrowRight
                size={18}
                className='text-zinc-500 group-hover:text-teal-400 group-hover:translate-x-1 transition-all shrink-0'
              />
            </div>
          </Link>
        </nav>
      </FadeIn>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className='pt-4 space-y-6'>
          <h2 className='text-xl sm:text-2xl font-bold text-white'>
            More in {project.domain}
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            {relatedProjects.map((related) => (
              <ProjectCard key={related.slug} project={related} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
