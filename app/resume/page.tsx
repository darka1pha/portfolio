import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PERSONAL_INFO, SITE_URL, SOCIAL_LINKS } from '@/lib/constants/navigation';
import { EXPERIENCES, EDUCATION } from '@/lib/constants/experience';
import { SKILL_CATEGORIES } from '@/lib/constants/skills';
import { PROJECTS } from '@/lib/constants/projects';
import PrintResumeButton from '@/components/resume/PrintResumeButton';

export const metadata: Metadata = {
  title: 'Resume / CV',
  description:
    'Curriculum Vitae of Abolfazl Omrani — Frontend Architect & React/Next.js Developer.',
  openGraph: {
    title: 'Resume | Abolfazl Omrani',
    description:
      'Experience, production projects, technical skills, and education of Abolfazl Omrani.',
    url: `${SITE_URL}/resume`,
  },
};

export default function ResumePage() {
  const highlightedProjects = PROJECTS.slice(0, 6);
  const githubLink = SOCIAL_LINKS.find((s) => s.platform === 'GitHub')?.url;
  const linkedinLink = SOCIAL_LINKS.find((s) => s.platform === 'LinkedIn')?.url;

  return (
    <div className='max-w-4xl mx-auto py-4 sm:py-8 space-y-6'>
      {/* Screen-only Action Toolbar */}
      <div className='print-hidden flex flex-wrap items-center justify-between gap-4 pb-2'>
        <Link
          href='/about'
          className='inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-teal-400 transition-colors'
        >
          <ArrowLeft size={14} />
          <span>Back to About</span>
        </Link>

        <div className='flex flex-wrap items-center gap-2.5'>
          {linkedinLink && (
            <a
              href={linkedinLink}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full glass-panel-subtle text-xs font-semibold text-zinc-300 hover:text-white hover:border-teal-500/30 transition-all'
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={13} />
            </a>
          )}
          <PrintResumeButton />
        </div>
      </div>

      {/* Printable Resume Sheet */}
      <article className='resume-sheet glass-panel rounded-3xl p-6 sm:p-12 border border-white/10 space-y-8 shadow-2xl'>
        {/* Header */}
        <header className='border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4'>
          <div>
            <h1 className='text-3xl sm:text-4xl font-extrabold tracking-tight text-white'>
              {PERSONAL_INFO.name}
            </h1>
            <p className='text-base sm:text-lg font-semibold text-teal-400 mt-1'>
              Frontend Architect &amp; React / Next.js Developer
            </p>
          </div>

          <div className='text-xs text-zinc-300 space-y-1 font-mono'>
            <div className='flex items-center gap-2'>
              <Mail size={12} className='text-teal-400 shrink-0' />
              <a href={`mailto:${PERSONAL_INFO.email}`} className='hover:underline'>
                {PERSONAL_INFO.email}
              </a>
            </div>
            <div className='flex items-center gap-2'>
              <Phone size={12} className='text-teal-400 shrink-0' />
              <span>{PERSONAL_INFO.phone}</span>
            </div>
            <div className='flex items-center gap-2'>
              <MapPin size={12} className='text-teal-400 shrink-0' />
              <span>{PERSONAL_INFO.shortLocation} (Remote / Worldwide)</span>
            </div>
            <div className='flex items-center gap-2'>
              <Globe size={12} className='text-teal-400 shrink-0' />
              <span>abolfazl.omrani.ir</span>
              {githubLink && <span>• github.com/darka1pha</span>}
            </div>
          </div>
        </header>

        {/* Summary */}
        <section className='space-y-2'>
          <h2 className='text-xs font-mono font-bold uppercase tracking-widest text-teal-400'>
            Executive Summary
          </h2>
          <p className='text-xs sm:text-sm text-zinc-300 leading-relaxed'>
            Frontend Developer &amp; Architect with {PERSONAL_INFO.experienceYears} years of experience engineering high-traffic React, Next.js, and TypeScript applications across enterprise port logistics, freight automation, corporate fintech/crowdfunding, e-commerce, and real-time 3D WebGL interfaces. Proven track record of improving workflow efficiency by up to 75%, boosting user engagement by 40%, and shipping strictly typed, SEO-optimized architectures.
          </p>
        </section>

        {/* Professional Experience */}
        <section className='space-y-5'>
          <h2 className='text-xs font-mono font-bold uppercase tracking-widest text-teal-400 border-b border-white/10 pb-2'>
            Professional Experience
          </h2>

          <div className='space-y-6'>
            {EXPERIENCES.map((exp) => (
              <div key={`${exp.company}-${exp.period}`} className='print-avoid-break space-y-2'>
                <div className='flex flex-wrap items-baseline justify-between gap-2'>
                  <div>
                    <h3 className='text-base font-bold text-white inline'>
                      {exp.role}
                    </h3>
                    <span className='text-sm text-teal-400 font-semibold'>
                      {' '}
                      · {exp.company}
                    </span>
                  </div>
                  <span className='text-xs font-mono text-zinc-400'>
                    {exp.period} | {exp.location}
                  </span>
                </div>

                <ul className='list-disc list-outside pl-4 space-y-1 text-xs sm:text-sm text-zinc-300 leading-relaxed'>
                  {exp.achievements.map((ach, idx) => (
                    <li key={idx}>{ach}</li>
                  ))}
                </ul>

                <div className='text-[11px] font-mono text-zinc-400 pt-0.5'>
                  Stack: {exp.technologies.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Production Projects */}
        <section className='space-y-4'>
          <h2 className='text-xs font-mono font-bold uppercase tracking-widest text-teal-400 border-b border-white/10 pb-2'>
            Selected Production Systems
          </h2>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            {highlightedProjects.map((project) => (
              <div
                key={project.slug}
                className='print-avoid-break p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1'
              >
                <div className='flex items-baseline justify-between gap-2'>
                  <h3 className='text-sm font-bold text-white'>
                    {project.title}
                  </h3>
                  <span className='text-[10px] font-mono text-teal-400'>
                    {project.category}
                  </span>
                </div>
                <p className='text-xs text-zinc-400 leading-snug'>
                  {project.tagline}
                </p>
                <div className='text-[10px] font-mono text-zinc-500 pt-0.5'>
                  {project.tags.slice(0, 5).join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className='space-y-3 print-avoid-break'>
          <h2 className='text-xs font-mono font-bold uppercase tracking-widest text-teal-400 border-b border-white/10 pb-2'>
            Core Technical Competencies
          </h2>

          <div className='space-y-2 text-xs sm:text-sm'>
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.title} className='flex flex-col sm:flex-row sm:gap-2'>
                <span className='font-bold text-white shrink-0 sm:w-52'>
                  {cat.title}:
                </span>
                <span className='text-zinc-300'>
                  {cat.skills.map((s) => s.name).join(', ')}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className='space-y-2 print-avoid-break'>
          <h2 className='text-xs font-mono font-bold uppercase tracking-widest text-teal-400 border-b border-white/10 pb-2'>
            Education
          </h2>

          <div className='flex flex-wrap items-baseline justify-between gap-2'>
            <div>
              <h3 className='text-sm sm:text-base font-bold text-white inline'>
                {EDUCATION.degree}
              </h3>
              <span className='text-xs sm:text-sm text-teal-400 font-medium'>
                {' '}
                · {EDUCATION.university}, {EDUCATION.location}
              </span>
            </div>
            <span className='text-xs font-mono text-zinc-400'>
              {EDUCATION.period} · GPA: {EDUCATION.gpa}
            </span>
          </div>
        </section>
      </article>
    </div>
  );
}
