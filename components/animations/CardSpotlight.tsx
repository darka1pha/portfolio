'use client';

import React, { useRef } from 'react';

interface CardSpotlightProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  className?: string;
}

export default function CardSpotlight({
  children,
  spotlightColor = 'rgba(45, 212, 191, 0.08)',
  className = '',
  style,
  ...props
}: CardSpotlightProps) {
  const divRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = divRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
  };

  const setSpotlightOpacity = (value: string) => {
    divRef.current?.style.setProperty('--spotlight-opacity', value);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setSpotlightOpacity('1')}
      onMouseLeave={() => setSpotlightOpacity('0')}
      onFocus={() => setSpotlightOpacity('1')}
      onBlur={() => setSpotlightOpacity('0')}
      className={`relative overflow-hidden rounded-2xl glass-panel transition-all duration-300 ${className}`}
      style={
        {
          '--spotlight-x': '0px',
          '--spotlight-y': '0px',
          '--spotlight-opacity': '0',
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <div
        className='pointer-events-none absolute -inset-px transition-opacity duration-300'
        style={{
          opacity: 'var(--spotlight-opacity, 0)',
          background: `radial-gradient(600px circle at var(--spotlight-x, 0px) var(--spotlight-y, 0px), ${spotlightColor}, transparent 40%)`,
        }}
        aria-hidden='true'
      />
      {children}
    </div>
  );
}
