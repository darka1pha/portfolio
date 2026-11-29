'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface CaseStudyKeyboardNavProps {
  prevSlug: string;
  nextSlug: string;
}

export default function CaseStudyKeyboardNav({
  prevSlug,
  nextSlug,
}: CaseStudyKeyboardNavProps) {
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      // Skip if a modal dialog (e.g. CommandPalette or Lightbox) is open
      if (document.querySelector('[role="dialog"]')) return;

      if (e.key === 'ArrowLeft') {
        router.push(`/works/${prevSlug}`);
      } else if (e.key === 'ArrowRight') {
        router.push(`/works/${nextSlug}`);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prevSlug, nextSlug, router]);

  return null;
}
