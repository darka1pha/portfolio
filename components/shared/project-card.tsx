import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { CardSpotlight } from '@/components/animations';
import type { Project } from '@/lib/constants/projects';

interface ProjectCardProps {
  project: Project;
  variant?: 'featured' | 'archive';
}

export default function ProjectCard({
  project,
  variant = 'archive',
}: ProjectCardProps) {
  const isFeatured = variant === 'featured';
  const visibleTags = isFeatured ? project.tags.slice(0, 4) : project.tags;
  const detailHref = `/works/${project.slug}`;

  return (
    <CardSpotlight className='group flex flex-col h-full border border-white/10 hover:border-teal-500/40 p-4 sm:p-5'>
      {/* Clickable Image Frame */}
      <Link
        href={detailHref}
        className='aspect-[16/10] relative rounded-xl overflow-hidden bg-zinc-950 mb-5 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400'
        aria-label={`View ${project.title} case study`}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={
            isFeatured
              ? '(max-width: 768px) 100vw, 600px'
              : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          }
          className='object-cover transition-transform duration-500 group-hover:scale-105'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-65 group-hover:opacity-35 transition-opacity' />

        {project.highlight && (
          <div
            className={`absolute top-3 left-3 rounded-full font-semibold tracking-wider uppercase bg-black/80 backdrop-blur-md text-teal-300 border border-white/10 ${
              isFeatured
                ? 'px-3 py-1 text-[11px]'
                : 'px-2.5 py-0.5 text-[10px]'
            }`}
          >
            {project.highlight}
          </div>
        )}
      </Link>

      {/* Content */}
      <div className='flex flex-col flex-1 justify-between'>
        <div>
          <div className='flex items-center justify-between gap-2 mb-2'>
            <span
              className={`font-semibold uppercase tracking-wider text-teal-400 ${
                isFeatured ? 'text-xs' : 'text-[11px]'
              }`}
            >
              {project.category}
            </span>
            <div className='flex items-center gap-1'>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors'
                  aria-label={`View ${project.title} GitHub repository`}
                >
                  <Github size={isFeatured ? 16 : 15} />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='p-1.5 rounded-lg text-zinc-400 hover:text-teal-400 hover:bg-white/10 transition-colors'
                  aria-label={`Visit ${project.title} live site`}
                >
                  <ArrowUpRight size={isFeatured ? 16 : 15} />
                </a>
              )}
            </div>
          </div>

          <Link href={detailHref} className='block group/title'>
            <h3
              className={`font-bold text-white mb-1 group-hover/title:text-teal-400 group-hover:text-teal-400 transition-colors ${
                isFeatured ? 'text-xl sm:text-2xl' : 'text-lg'
              }`}
            >
              {project.title}
            </h3>
          </Link>

          {project.tagline && (
            <p
              className={`font-mono text-teal-400/90 line-clamp-1 ${
                isFeatured ? 'text-xs mb-2.5' : 'text-[11px] mb-2'
              }`}
            >
              {project.tagline}
            </p>
          )}

          <p
            className={`text-zinc-400 mb-4 leading-relaxed ${
              isFeatured
                ? 'text-xs sm:text-sm line-clamp-2'
                : 'text-xs line-clamp-3'
            }`}
          >
            {project.description}
          </p>
        </div>

        <div className='space-y-3 pt-3 border-t border-white/5'>
          {visibleTags.length > 0 && (
            <div className='flex flex-wrap gap-1.5'>
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className={`rounded font-medium bg-white/5 text-zinc-300 border border-white/5 ${
                    isFeatured
                      ? 'px-2.5 py-1 rounded-md text-[11px]'
                      : 'px-2 py-0.5 text-[10px]'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <Link
            href={detailHref}
            className='inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-teal-400 transition-colors group/link'
          >
            <span>View Case Study</span>
            <ArrowRight
              size={13}
              className='group-hover/link:translate-x-1 transition-transform'
            />
          </Link>
        </div>
      </div>
    </CardSpotlight>
  );
}
