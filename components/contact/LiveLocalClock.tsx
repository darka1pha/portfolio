'use client';

import React, { useEffect, useState } from 'react';

export default function LiveLocalClock() {
  const [timeState, setTimeState] = useState<{
    formatted: string;
    isWorkingHours: boolean;
  } | null>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Tehran',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);

        const hour = Number(formatted.split(':')[0]);
        const isWorkingHours = hour >= 9 && hour < 20;
        setTimeState({ formatted, isWorkingHours });
      } catch {
        setTimeState(null);
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!timeState) {
    return <span>Tehran, Iran (UTC+3:30)</span>;
  }

  return (
    <div className='flex flex-wrap items-center gap-2'>
      <span>Tehran</span>
      <span className='font-mono text-xs px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-teal-300'>
        {timeState.formatted} IRST
      </span>
      <span className='text-[11px] text-zinc-400'>
        • {timeState.isWorkingHours ? 'Working Hours' : 'Replies < 24h'}
      </span>
    </div>
  );
}
