'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
}

export default function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type='button'
      onClick={copyEmail}
      className='text-xs text-teal-400 hover:text-teal-300 font-semibold inline-flex items-center gap-1'
      aria-label='Copy email'
    >
      {copied ? (
        <>
          <Check size={12} className='text-emerald-400' />
          <span className='text-emerald-400'>Copied!</span>
        </>
      ) : (
        <>
          <Copy size={12} />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
