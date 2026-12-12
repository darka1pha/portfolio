'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, KeyRound, Loader2, Lock, ShieldAlert } from 'lucide-react';
import { adminLoginAction } from '@/lib/actions/adminProjects';

interface AdminLoginGateProps {
  isConfigured: boolean;
}

export default function AdminLoginGate({ isConfigured }: AdminLoginGateProps) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    setError(null);

    startTransition(async () => {
      const res = await adminLoginAction(password);
      if (res.ok) {
        router.refresh();
      } else {
        setError(res.error || 'Authentication failed.');
      }
    });
  };

  if (!isConfigured) {
    return (
      <div className='min-h-[65vh] flex items-center justify-center py-12'>
        <div className='glass-panel rounded-3xl p-8 sm:p-10 border border-amber-500/30 max-w-lg w-full space-y-5'>
          <div className='w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400'>
            <ShieldAlert size={24} />
          </div>

          <div className='space-y-2'>
            <h1 className='text-2xl font-bold text-white'>
              Admin Panel Not Configured
            </h1>
            <p className='text-sm text-zinc-400 leading-relaxed'>
              Set <code className='text-teal-300 font-mono'>ADMIN_PASSWORD</code> (and{' '}
              <code className='text-teal-300 font-mono'>GITHUB_TOKEN</code> on Vercel) in your environment variables to unlock the project studio.
            </p>
          </div>

          <div className='rounded-2xl bg-black/60 border border-white/10 p-4 font-mono text-xs text-zinc-300 space-y-1 overflow-x-auto'>
            <div className='text-zinc-500'># .env.local or Vercel Environment Variables</div>
            <div>ADMIN_PASSWORD=your-strong-password</div>
            <div>GITHUB_TOKEN=ghp_yourFineGrainedToken</div>
            <div>GITHUB_REPO=darka1pha/portfolio</div>
            <div>GITHUB_BRANCH=main</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-[65vh] flex items-center justify-center py-12'>
      <div className='glass-panel rounded-3xl p-8 sm:p-10 border border-white/10 max-w-md w-full space-y-6 shadow-2xl'>
        <div className='flex items-center gap-3.5'>
          <div className='w-11 h-11 rounded-2xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-400 shrink-0'>
            <Lock size={20} />
          </div>
          <div>
            <span className='text-[11px] font-mono uppercase tracking-widest text-teal-400'>
              Protected Studio
            </span>
            <h1 className='text-xl sm:text-2xl font-bold text-white'>
              Portfolio Admin
            </h1>
          </div>
        </div>

        <p className='text-xs sm:text-sm text-zinc-400 leading-relaxed'>
          Enter your admin password to add, edit, reorder, or remove portfolio projects without a database.
        </p>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label
              htmlFor='admin-password'
              className='block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2'
            >
              Admin Password
            </label>
            <div className='relative'>
              <KeyRound
                size={15}
                className='absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500'
              />
              <input
                id='admin-password'
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='Enter ADMIN_PASSWORD...'
                autoFocus
                required
                className='w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-teal-500/60 transition-colors'
              />
              <button
                type='button'
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white'
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {error && (
            <div className='p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300'>
              {error}
            </div>
          )}

          <button
            type='submit'
            disabled={isPending || !password.trim()}
            className='w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-teal-500 text-black font-bold text-sm hover:bg-teal-400 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none'
          >
            {isPending ? (
              <>
                <Loader2 size={16} className='animate-spin' />
                <span>Verifying...</span>
              </>
            ) : (
              <span>Unlock Project Studio</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
