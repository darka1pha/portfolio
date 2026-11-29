import './globals.css';
import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';
import BackToTop from '@/components/BackToTop';
import { ScrollProgress } from '@/components/animations';
import { PERSONAL_INFO, SITE_URL, SOCIAL_LINKS } from '@/lib/constants/navigation';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const viewport: Viewport = {
  themeColor: '#090a0f',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: 'Abolfazl Omrani | Frontend Architect & Creative Developer',
    template: '%s | Abolfazl Omrani',
  },
  description:
    'Creative Frontend Engineer specializing in Next.js, React, TypeScript, Three.js, and high-performance adaptive web applications.',
  metadataBase: new URL(SITE_URL),
  verification: { google: 'lDm-cObga-_xjhinBJE7AfadBEmH9XzNDn44it9SdSc' },
  keywords: [
    'Abolfazl Omrani',
    'DarkAlpha',
    'Creative Developer',
    'Frontend Architect',
    'Next.js',
    'React 19',
    'Three.js',
    'Tailwind CSS',
    'TypeScript',
    'Web Development',
    'Software Engineer',
    'Iran Web Developer',
  ],
  authors: [{ name: 'Abolfazl Omrani', url: SITE_URL }],
  creator: 'Abolfazl Omrani',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'Abolfazl Omrani | Frontend Architect & Creative Developer',
    description:
      'High-performance Next.js portfolio showcasing enterprise logistics, fintech platforms, interactive 3D web graphics, and modern architectures.',
    siteName: 'Abolfazl Omrani Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abolfazl Omrani | Frontend Architect',
    description:
      'High-performance Next.js portfolio showcasing enterprise logistics, fintech platforms, interactive 3D web graphics, and modern architectures.',
    creator: '@ab01f421',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: PERSONAL_INFO.name,
      alternateName: PERSONAL_INFO.nickname,
      url: SITE_URL,
      email: `mailto:${PERSONAL_INFO.email}`,
      jobTitle: PERSONAL_INFO.role,
      sameAs: SOCIAL_LINKS.map((link) => link.url),
      knowsAbout: [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Three.js',
        'Frontend Architecture',
      ],
    },
    {
      '@type': 'WebSite',
      name: 'Abolfazl Omrani Portfolio',
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className='dark'>
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-[#090a0f] text-foreground min-h-screen flex flex-col relative selection:bg-teal-500/20 selection:text-teal-200 antialiased`}
      >
        <a
          href='#main-content'
          className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-teal-500 focus:text-black focus:font-bold focus:text-xs'
        >
          Skip to main content
        </a>

        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Scroll Progress Bar */}
        <ScrollProgress />

        {/* Ambient background decoration */}
        <div
          className='fixed inset-0 bg-radial-ambient pointer-events-none z-0'
          aria-hidden='true'
        />
        <div
          className='fixed inset-0 bg-grid-pattern opacity-30 pointer-events-none z-0'
          aria-hidden='true'
        />

        {/* Header Navigation & Command Palette */}
        <Navbar />
        <CommandPalette />

        {/* Main Content Area */}
        <main
          id='main-content'
          className='flex-1 relative z-10 pt-24 sm:pt-28 pb-12 sm:pb-16 container mx-auto px-4 sm:px-6 max-w-7xl'
        >
          {children}
        </main>

        {/* Footer */}
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
