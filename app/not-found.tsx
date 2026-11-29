import Link from 'next/link';
import { ArrowLeft, Compass, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className='min-h-[65vh] flex items-center justify-center py-16'>
      <div className='glass-panel rounded-3xl p-8 sm:p-14 border border-white/10 max-w-xl w-full text-center relative overflow-hidden'>
        <div
          className='absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-64 bg-teal-500/15 blur-3xl rounded-full pointer-events-none'
          aria-hidden='true'
        />

        <div className='relative z-10 space-y-6'>
          <div className='inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-widest bg-teal-500/10 text-teal-400 border border-teal-500/25'>
            <Sparkles size={13} />
            <span>Error 404</span>
          </div>

          <h1 className='text-5xl sm:text-7xl font-extrabold tracking-tight text-gradient-teal font-mono'>
            404
          </h1>

          <div className='space-y-2'>
            <h2 className='text-xl sm:text-2xl font-bold text-white'>
              Route Not Found
            </h2>
            <p className='text-sm text-zinc-400 max-w-md mx-auto leading-relaxed'>
              The page or project you&apos;re looking for may have moved or doesn&apos;t exist. Explore the portfolio archive or head back home.
            </p>
          </div>

          <div className='flex flex-wrap items-center justify-center gap-3 pt-2'>
            <Link
              href='/'
              className='inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-500 text-black font-bold text-sm hover:bg-teal-400 transition-all active:scale-95'
            >
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </Link>
            <Link
              href='/works'
              className='inline-flex items-center gap-2 px-6 py-3 rounded-full glass-panel-subtle text-zinc-200 font-semibold text-sm hover:text-white hover:border-teal-500/30 transition-all active:scale-95'
            >
              <Compass size={16} className='text-teal-400' />
              <span>Browse Works</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
