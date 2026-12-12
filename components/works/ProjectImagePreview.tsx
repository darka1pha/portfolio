'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Lock, Maximize2, X } from 'lucide-react';

interface ProjectImagePreviewProps {
  image: string;
  blurDataURL?: string;
  title: string;
  liveUrl?: string;
}

function formatHost(liveUrl?: string): string {
  if (!liveUrl) return 'enterprise.internal';
  try {
    return new URL(liveUrl).host.replace(/^www\./, '');
  } catch {
    return liveUrl;
  }
}

export default function ProjectImagePreview({
  image,
  blurDataURL,
  title,
  liveUrl,
}: ProjectImagePreviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const hostLabel = formatHost(liveUrl);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <div className='glass-panel rounded-3xl p-2 sm:p-3 border border-white/10 overflow-hidden shadow-2xl'>
        <div className='rounded-2xl overflow-hidden border border-white/10 bg-zinc-950'>
          {/* Browser Chrome Header */}
          <div className='flex items-center justify-between px-4 py-2.5 bg-zinc-900/95 border-b border-white/10'>
            <div className='flex items-center gap-2' aria-hidden='true'>
              <span className='w-2.5 h-2.5 rounded-full bg-rose-500/80' />
              <span className='w-2.5 h-2.5 rounded-full bg-amber-500/80' />
              <span className='w-2.5 h-2.5 rounded-full bg-emerald-500/80' />
            </div>

            <div className='inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/50 border border-white/5 text-xs font-mono text-zinc-400'>
              <Lock size={11} className='text-teal-400' />
              <span>{hostLabel}</span>
              {liveUrl && (
                <a
                  href={liveUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='ml-1 text-zinc-400 hover:text-teal-400 transition-colors'
                  aria-label={`Open ${title} in new tab`}
                >
                  <ArrowUpRight size={12} />
                </a>
              )}
            </div>

            <button
              type='button'
              onClick={() => setIsOpen(true)}
              className='inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-teal-400 transition-colors'
              aria-label={`Expand ${title} preview`}
            >
              <Maximize2 size={13} />
              <span className='hidden sm:inline'>Inspect</span>
            </button>
          </div>

          {/* Click-to-zoom Image */}
          <button
            type='button'
            onClick={() => setIsOpen(true)}
            className='relative aspect-[16/10] w-full block overflow-hidden bg-zinc-950 group cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400'
            aria-label={`Zoom ${title} screenshot`}
          >
            <Image
              src={image}
              alt={title}
              fill
              priority
              placeholder={blurDataURL ? 'blur' : 'empty'}
              blurDataURL={blurDataURL}
              sizes='(max-width: 1280px) 100vw, 1200px'
              className='object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]'
            />
            <div className='absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[11px] font-mono text-zinc-200 opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5'>
              <Maximize2 size={12} className='text-teal-400' />
              <span>Click to enlarge</span>
            </div>
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            role='dialog'
            aria-modal='true'
            aria-label={`${title} full-size preview`}
            className='fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 cursor-zoom-out'
          >
            <button
              type='button'
              onClick={() => setIsOpen(false)}
              aria-label='Close preview'
              className='absolute top-5 right-5 p-2.5 rounded-full bg-zinc-900/90 border border-white/15 text-zinc-300 hover:text-white hover:border-teal-500/40 transition-colors z-10'
            >
              <X size={20} />
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className='relative w-full max-w-6xl aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-zinc-950 shadow-2xl cursor-default'
            >
              <Image
                src={image}
                alt={title}
                fill
                sizes='100vw'
                className='object-contain bg-zinc-950'
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
