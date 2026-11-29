'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, X } from 'lucide-react';
import { PROJECTS, type ProjectDomain } from '@/lib/constants/projects';
import { FadeIn } from '@/components/animations';
import ProjectCard from '@/components/shared/project-card';

const FILTER_DOMAINS: Array<'All' | ProjectDomain> = [
  'All',
  'Fintech',
  'Logistics',
  'DevTools',
  '3D / WebGL',
  'Commerce',
  'Platform',
];

function isValidDomain(value: string | null): value is ProjectDomain {
  return Boolean(
    value && (FILTER_DOMAINS as string[]).includes(value) && value !== 'All'
  );
}

export default function WorksGallery() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlDomain = searchParams.get('domain');
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectDomain>(() =>
    isValidDomain(urlDomain) ? urlDomain : 'All'
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    const nextDomain = isValidDomain(urlDomain) ? urlDomain : 'All';
    setActiveFilter(nextDomain);
  }, [urlDomain]);

  const handleSelectDomain = (domain: 'All' | ProjectDomain) => {
    setActiveFilter(domain);
    const params = new URLSearchParams(searchParams.toString());
    if (domain === 'All') {
      params.delete('domain');
    } else {
      params.set('domain', domain);
    }
    const qs = params.toString();
    router.replace(qs ? `/works?${qs}` : '/works', { scroll: false });
  };

  const domainCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const domain of FILTER_DOMAINS) {
      if (domain !== 'All') {
        counts[domain] = PROJECTS.filter((p) => p.domain === domain).length;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const matchesDomain =
        activeFilter === 'All' || project.domain === activeFilter;

      if (!matchesDomain) return false;
      if (!normalizedQuery) return true;

      return (
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.tagline.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery) ||
        project.category.toLowerCase().includes(normalizedQuery) ||
        project.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [activeFilter, query]);

  return (
    <>
      {/* Filter & Search Bar */}
      <FadeIn delay={0.1}>
        <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-4 border-b border-white/5'>
          <div
            role='tablist'
            aria-label='Filter projects by domain'
            className='flex flex-wrap items-center gap-2'
          >
            <div className='flex items-center gap-1.5 mr-1 text-xs font-semibold text-zinc-500 uppercase tracking-wider'>
              <Filter size={14} />
              <span>Filter:</span>
            </div>

            {FILTER_DOMAINS.map((domain) => {
              const isSelected = activeFilter === domain;
              return (
                <button
                  key={domain}
                  type='button'
                  role='tab'
                  aria-selected={isSelected}
                  onClick={() => handleSelectDomain(domain)}
                  className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                    isSelected
                      ? 'text-black'
                      : 'glass-panel text-zinc-400 hover:text-white hover:border-white/20'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId='works-filter-indicator'
                      className='absolute inset-0 rounded-full bg-teal-500 shadow-md shadow-teal-500/20 -z-10'
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span>{domain}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected
                        ? 'bg-black/15 text-black/80'
                        : 'bg-white/5 text-zinc-500'
                    }`}
                  >
                    {domainCounts[domain]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className='flex items-center gap-3'>
            <div className='relative flex-1 sm:w-64'>
              <Search
                size={14}
                className='absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none'
              />
              <input
                type='text'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search projects or tech...'
                aria-label='Search projects'
                className='w-full pl-9 pr-8 py-2 rounded-full text-xs bg-white/5 border border-white/10 text-white placeholder:text-zinc-500 focus:outline-none focus:border-teal-500/50 transition-colors'
              />
              {query && (
                <button
                  type='button'
                  onClick={() => setQuery('')}
                  aria-label='Clear search'
                  className='absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white'
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <div className='text-xs text-zinc-500 font-mono whitespace-nowrap hidden sm:block'>
              {filteredProjects.length} / {PROJECTS.length}
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <motion.div
          layout
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                key={project.slug}
              >
                <ProjectCard project={project} variant='archive' />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className='glass-panel rounded-2xl p-10 text-center border border-white/10'>
          <p className='text-zinc-300 font-semibold mb-2'>
            No projects match &ldquo;{query || activeFilter}&rdquo;
          </p>
          <p className='text-xs text-zinc-500 mb-4'>
            Try clearing your search or switching back to All categories.
          </p>
          <button
            type='button'
            onClick={() => {
              setQuery('');
              handleSelectDomain('All');
            }}
            className='px-4 py-2 rounded-full bg-teal-500 text-black text-xs font-semibold hover:bg-teal-400 transition-colors'
          >
            Reset Filters
          </button>
        </div>
      )}
    </>
  );
}
