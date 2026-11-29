'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Cpu, ShieldCheck } from 'lucide-react';

type TabKey = 'profile.ts' | 'stack.ts' | 'impact.json';

const TABS: Array<{ key: TabKey; raw: string }> = [
  {
    key: 'profile.ts',
    raw: `const engineer: SystemArchitect = {
  name: 'Abolfazl Omrani',
  domain: 'Fintech, Port Logistics & 3D Web',
  stack: ['Next.js 16+', 'React 19', 'TypeScript'],
  architecture: ['Server Actions', 'PWA', 'Three.js'],
  principles: {
    typeSafety: '100% Strict',
    telemetry: 'Real-Time Sockets',
    performance: '< 1.2s LCP',
  },
};`,
  },
  {
    key: 'stack.ts',
    raw: `export const productionStack = {
  frontend: ['Next.js App Router', 'React 19', 'TypeScript'],
  stateAndData: ['TanStack Query', 'Zustand', 'Zod'],
  uiAndMotion: ['Tailwind CSS', 'Shadcn / Radix', 'Framer Motion'],
  spatialAndGeo: ['React Three Fiber', 'GLSL', 'Mapbox / Leaflet'],
  infra: ['Supabase', 'Docker', 'Nginx', 'WebSockets'],
} as const;`,
  },
  {
    key: 'impact.json',
    raw: `{
  "cargoWorkflowEfficiency": "+75%",
  "adminHoursSavedWeekly": "20+ hrs",
  "freightPlatformEngagement": "+40%",
  "fundingReviewTime": "-20%",
  "lighthouseGain": "+20 pts",
  "productionUptime": "99.9%"
}`,
  },
];

export default function InteractiveIdeCard() {
  const [activeTab, setActiveTab] = useState<TabKey>('profile.ts');
  const [copied, setCopied] = useState(false);

  const activeData = TABS.find((t) => t.key === activeTab) || TABS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeData.raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className='relative w-full max-w-[360px] sm:max-w-[440px] rounded-3xl overflow-hidden glass-panel border border-white/20 p-4 sm:p-5 shadow-2xl bg-zinc-950/90 group'>
      {/* Outer halo */}
      <div className='absolute -inset-1 rounded-3xl bg-teal-500/20 blur-xl opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none' />

      {/* IDE Window Header with Interactive Tabs */}
      <div className='relative flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-white/10'>
        <div className='flex items-center gap-1.5 shrink-0' aria-hidden='true'>
          <div className='w-2.5 h-2.5 rounded-full bg-rose-500/80' />
          <div className='w-2.5 h-2.5 rounded-full bg-amber-500/80' />
          <div className='w-2.5 h-2.5 rounded-full bg-emerald-500/80' />
        </div>

        <div
          role='tablist'
          aria-label='Code preview tabs'
          className='flex items-center gap-1 overflow-x-auto no-scrollbar'
        >
          {TABS.map((tab) => {
            const isSelected = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type='button'
                role='tab'
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.key)}
                className={`relative px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'text-teal-300'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId='ide-tab-pill'
                    className='absolute inset-0 rounded-lg bg-teal-500/15 border border-teal-500/30 -z-10'
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {tab.key}
              </button>
            );
          })}
        </div>

        <button
          type='button'
          onClick={handleCopy}
          aria-label='Copy code snippet'
          className='p-1.5 rounded-lg text-zinc-400 hover:text-teal-300 hover:bg-white/5 transition-colors shrink-0'
        >
          {copied ? (
            <Check size={13} className='text-emerald-400' />
          ) : (
            <Copy size={13} />
          )}
        </button>
      </div>

      {/* Code Viewport */}
      <div className='relative font-mono text-[11px] sm:text-xs leading-relaxed rounded-2xl bg-black/65 p-4 border border-white/5 min-h-[215px] overflow-x-auto'>
        <AnimatePresence mode='wait'>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            {activeTab === 'profile.ts' && (
              <div className='space-y-1'>
                <div className='text-zinc-500'>
                  <span className='text-teal-400'>const</span>{' '}
                  <span className='text-yellow-300'>engineer</span>:{' '}
                  <span className='text-emerald-400'>SystemArchitect</span> = &#123;
                </div>
                <div className='pl-4 space-y-1 text-zinc-300'>
                  <div>
                    <span className='text-zinc-400'>name:</span>{' '}
                    <span className='text-teal-300'>&apos;Abolfazl Omrani&apos;</span>,
                  </div>
                  <div>
                    <span className='text-zinc-400'>domain:</span>{' '}
                    <span className='text-teal-300'>
                      &apos;Fintech, Port Logistics &amp; 3D&apos;
                    </span>
                    ,
                  </div>
                  <div>
                    <span className='text-zinc-400'>stack:</span> [
                    <span className='text-emerald-300'>&apos;Next.js 16+&apos;</span>,{' '}
                    <span className='text-emerald-300'>&apos;React 19&apos;</span>,{' '}
                    <span className='text-emerald-300'>&apos;TS&apos;</span>],
                  </div>
                  <div>
                    <span className='text-zinc-400'>architecture:</span> [
                    <span className='text-teal-200'>&apos;RSC&apos;</span>,{' '}
                    <span className='text-teal-200'>&apos;PWA&apos;</span>,{' '}
                    <span className='text-teal-200'>&apos;Three.js&apos;</span>],
                  </div>
                  <div>
                    <span className='text-zinc-400'>principles:</span> &#123;
                  </div>
                  <div className='pl-4 text-zinc-400'>
                    typeSafety:{' '}
                    <span className='text-emerald-400'>&apos;100% Strict&apos;</span>,
                    <br />
                    telemetry:{' '}
                    <span className='text-emerald-400'>&apos;Real-Time Sockets&apos;</span>,
                    <br />
                    performance:{' '}
                    <span className='text-emerald-400'>&apos;&lt; 1.2s LCP&apos;</span>,
                  </div>
                  <div>&#125;,</div>
                </div>
                <div className='text-zinc-500'>&#125;;</div>
              </div>
            )}

            {activeTab === 'stack.ts' && (
              <div className='space-y-1'>
                <div className='text-zinc-500'>
                  <span className='text-teal-400'>export const</span>{' '}
                  <span className='text-yellow-300'>productionStack</span> = &#123;
                </div>
                <div className='pl-4 space-y-1.5 text-zinc-300'>
                  <div>
                    <span className='text-zinc-400'>core:</span> [
                    <span className='text-emerald-300'>&apos;Next.js&apos;</span>,{' '}
                    <span className='text-emerald-300'>&apos;React 19&apos;</span>,{' '}
                    <span className='text-emerald-300'>&apos;TypeScript&apos;</span>],
                  </div>
                  <div>
                    <span className='text-zinc-400'>data:</span> [
                    <span className='text-teal-300'>&apos;TanStack Query&apos;</span>,{' '}
                    <span className='text-teal-300'>&apos;Zustand&apos;</span>,{' '}
                    <span className='text-teal-300'>&apos;Zod&apos;</span>],
                  </div>
                  <div>
                    <span className='text-zinc-400'>ui:</span> [
                    <span className='text-emerald-300'>&apos;Tailwind&apos;</span>,{' '}
                    <span className='text-emerald-300'>&apos;Radix / Shadcn&apos;</span>],
                  </div>
                  <div>
                    <span className='text-zinc-400'>spatial:</span> [
                    <span className='text-teal-200'>&apos;R3F&apos;</span>,{' '}
                    <span className='text-teal-200'>&apos;Rapier 3D&apos;</span>,{' '}
                    <span className='text-teal-200'>&apos;GLSL&apos;</span>],
                  </div>
                  <div>
                    <span className='text-zinc-400'>cloud:</span> [
                    <span className='text-emerald-300'>&apos;Supabase&apos;</span>,{' '}
                    <span className='text-emerald-300'>&apos;Docker&apos;</span>,{' '}
                    <span className='text-emerald-300'>&apos;Nginx&apos;</span>],
                  </div>
                </div>
                <div className='text-zinc-500'>
                  &#125; <span className='text-teal-400'>as const</span>;
                </div>
              </div>
            )}

            {activeTab === 'impact.json' && (
              <div className='space-y-1 text-zinc-300'>
                <div className='text-zinc-500'>&#123;</div>
                <div className='pl-4 space-y-1'>
                  <div>
                    <span className='text-teal-300'>&quot;cargoEfficiency&quot;</span>:{' '}
                    <span className='text-emerald-400'>&quot;+75% faster&quot;</span>,
                  </div>
                  <div>
                    <span className='text-teal-300'>&quot;adminTimeSaved&quot;</span>:{' '}
                    <span className='text-emerald-400'>&quot;20+ hrs/week&quot;</span>,
                  </div>
                  <div>
                    <span className='text-teal-300'>&quot;freightEngagement&quot;</span>:{' '}
                    <span className='text-emerald-400'>&quot;+40% growth&quot;</span>,
                  </div>
                  <div>
                    <span className='text-teal-300'>&quot;fundingReviewTime&quot;</span>:{' '}
                    <span className='text-emerald-400'>&quot;-20% turnaround&quot;</span>,
                  </div>
                  <div>
                    <span className='text-teal-300'>&quot;lighthouseScore&quot;</span>:{' '}
                    <span className='text-emerald-400'>&quot;+20 pts&quot;</span>,
                  </div>
                  <div>
                    <span className='text-teal-300'>&quot;deploymentUptime&quot;</span>:{' '}
                    <span className='text-emerald-400'>&quot;99.9%&quot;</span>
                  </div>
                </div>
                <div className='text-zinc-500'>&#125;</div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Live Capabilities Badges */}
      <div className='grid grid-cols-2 gap-2 mt-4'>
        <div className='p-2.5 rounded-xl glass-panel-subtle border border-white/5'>
          <div className='flex items-center gap-1.5 text-[11px] font-semibold text-zinc-300'>
            <Cpu size={13} className='text-teal-400' />
            <span>Core Focus</span>
          </div>
          <p className='text-[10px] text-zinc-400 mt-0.5'>
            Fintech, Logistics &amp; 3D
          </p>
        </div>

        <div className='p-2.5 rounded-xl glass-panel-subtle border border-white/5'>
          <div className='flex items-center gap-1.5 text-[11px] font-semibold text-zinc-300'>
            <ShieldCheck size={13} className='text-emerald-400' />
            <span>Standards</span>
          </div>
          <p className='text-[10px] text-zinc-400 mt-0.5'>
            Clean Code &amp; Zod Schemas
          </p>
        </div>
      </div>

      {/* Status Footer */}
      <div className='mt-3.5 p-3 rounded-xl glass-panel-subtle border border-white/10 flex items-center justify-between text-xs'>
        <div className='flex items-center gap-2'>
          <div className='w-2 h-2 rounded-full bg-teal-400 animate-pulse' />
          <span className='font-mono text-zinc-300 text-[11px]'>
            Kaveh Port &amp; Marine Services
          </span>
        </div>
        <span className='text-[10px] font-mono text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20'>
          Active
        </span>
      </div>
    </div>
  );
}
