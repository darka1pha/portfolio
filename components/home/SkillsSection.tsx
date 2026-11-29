'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_CATEGORIES } from '@/lib/constants/skills';
import { FadeIn, SectionHeading, CardSpotlight } from '@/components/animations';
import { Layers, Palette, Box, Sparkles } from 'lucide-react';

const categoryIcons: Record<string, React.ElementType> = {
  'Frontend Engineering': Layers,
  'UI Engineering & Motion': Palette,
  'Platform, 3D & Geospatial': Box,
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>(
    SKILL_CATEGORIES[0].title
  );

  const selectedCategoryData =
    SKILL_CATEGORIES.find((cat) => cat.title === activeCategory) ||
    SKILL_CATEGORIES[0];

  return (
    <section className='py-20 md:py-28 relative' id='skills'>
      <SectionHeading
        eyebrow='Technical Stack'
        title='Engineered with Modern'
        highlightText='Technologies & Tools'
        description='A curated set of technologies I use to build scalable web applications, fluid animations, and immersive visual canvases.'
      />

      {/* Category Tabs */}
      <FadeIn delay={0.1}>
        <div
          role='tablist'
          aria-label='Skill categories'
          className='flex flex-wrap gap-2.5 mb-10 pb-2'
        >
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = categoryIcons[cat.title] || Sparkles;
            const isSelected = activeCategory === cat.title;

            return (
              <button
                key={cat.title}
                type='button'
                role='tab'
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.title)}
                className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                  isSelected
                    ? 'text-black'
                    : 'glass-panel text-zinc-400 hover:text-white hover:border-white/20'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId='skill-tab-indicator'
                    className='absolute inset-0 rounded-xl bg-teal-500 shadow-lg shadow-teal-500/20 -z-10'
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon size={16} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>
      </FadeIn>

      {/* Active Category Display */}
      <div className='glass-panel rounded-3xl p-6 sm:p-10 border border-white/10'>
        <AnimatePresence mode='wait'>
          <motion.div
            key={selectedCategoryData.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className='max-w-2xl mb-8'>
              <span className='text-xs font-semibold uppercase tracking-wider text-teal-400 font-mono'>
                {selectedCategoryData.eyebrow}
              </span>
              <h3 className='text-2xl sm:text-3xl font-bold text-white mt-1 mb-2'>
                {selectedCategoryData.title}
              </h3>
              <p className='text-zinc-400 text-sm sm:text-base leading-relaxed'>
                {selectedCategoryData.description}
              </p>
            </div>

            {/* Skills Grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              {selectedCategoryData.skills.map((skill) => (
                <CardSpotlight
                  key={skill.name}
                  className='p-5 border border-white/5 hover:border-teal-500/40 transition-all'
                >
                  <div className='flex items-center justify-between gap-2 mb-2'>
                    <h4 className='text-base font-bold text-white'>
                      {skill.name}
                    </h4>
                    <span className='px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold tracking-wide bg-teal-500/10 text-teal-400 border border-teal-500/30'>
                      {skill.level}
                    </span>
                  </div>
                  {skill.description && (
                    <p className='text-xs sm:text-sm text-zinc-400 leading-relaxed'>
                      {skill.description}
                    </p>
                  )}
                </CardSpotlight>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
