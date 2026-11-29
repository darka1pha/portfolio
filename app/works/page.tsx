import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SectionHeading } from '@/components/animations';
import WorksGallery from '@/components/works/WorksGallery';
import { SITE_URL } from '@/lib/constants/navigation';

export const metadata: Metadata = {
  title: 'Works',
  description:
    'Explore production web applications across fintech, maritime port logistics, developer tools, e-commerce, and interactive 3D WebGL experiences.',
  openGraph: {
    title: 'Works | Abolfazl Omrani',
    description:
      'A gallery of production Next.js, React, TypeScript, and 3D WebGL applications.',
    url: `${SITE_URL}/works`,
  },
};

export default function WorksPage() {
  return (
    <div className='py-6 sm:py-10'>
      <SectionHeading
        eyebrow='Project Archive'
        title='Crafted Digital Products &'
        highlightText='Architectures'
        description='A comprehensive gallery of production web applications, fintech & logistics platforms, interactive 3D simulations, and developer tools.'
      />
      <Suspense fallback={<div className='min-h-[420px]' />}>
        <WorksGallery />
      </Suspense>
    </div>
  );
}
