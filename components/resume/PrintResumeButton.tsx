'use client';

import { Printer } from 'lucide-react';

export default function PrintResumeButton() {
  return (
    <button
      type='button'
      onClick={() => window.print()}
      className='inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-teal-500 text-black font-bold text-xs sm:text-sm hover:bg-teal-400 transition-all hover:shadow-lg hover:shadow-teal-500/25 active:scale-95'
    >
      <Printer size={15} />
      <span>Save as PDF / Print</span>
    </button>
  );
}
