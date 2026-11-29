import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { FadeIn, SectionHeading } from '@/components/animations';
import { PERSONAL_INFO } from '@/lib/constants/navigation';
import InteractiveIdeCard from '@/components/home/InteractiveIdeCard';

export default function AboutSection() {
  const highlights = [
    { label: 'Enterprise Logistics & Port Systems', desc: 'End-to-end import/export workflow & cargo tracking' },
    { label: 'Freight & Fleet Management', desc: 'Automated pricing platforms (Baarika & Nobaar)' },
    { label: 'Fintech & Crowdfunding', desc: 'Corporate financing & investor matching (Zinvo)' },
    { label: '3D WebGL & Interactive Experiences', desc: 'React Three Fiber, Rapier physics & GLSL shaders' },
  ];

  const stats = [
    { value: PERSONAL_INFO.experienceYears, label: 'Years Experience' },
    { value: '75%', label: 'Efficiency Boost' },
    { value: '99.9%', label: 'Deployment Uptime' },
    { value: '100%', label: 'Type Safety' },
  ];

  return (
    <section className='py-16 md:py-24 relative'>
      <SectionHeading
        eyebrow='About Abolfazl'
        title='Engineering Scalable Frontends with'
        highlightText='Measurable Impact'
        description='Delivering production applications across logistics, maritime ports, freight management, fintech, and 3D web interfaces.'
      />

      <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center'>
        {/* Left Column: Story & Highlights */}
        <div className='lg:col-span-7 space-y-6'>
          <FadeIn delay={0.1}>
            <p className='text-zinc-200 text-base sm:text-lg leading-relaxed'>
              Hello, I&apos;m <span className='text-white font-bold'>Abolfazl Omrani</span>. I am a front-end developer with{' '}
              <span className='text-teal-400 font-semibold'>
                {PERSONAL_INFO.experienceYears} years of professional experience
              </span>{' '}
              building scalable web applications with React, Next.js, TypeScript, and modern web technologies.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p className='text-zinc-400 text-sm sm:text-base leading-relaxed'>
              My track record includes developing mission-critical systems such as port cargo workflows for{' '}
              <span className='text-zinc-200 font-medium'>Kaveh Port &amp; Marine Services</span>, high-traffic freight platforms like{' '}
              <span className='text-zinc-200 font-medium'>Baarika.com</span> and{' '}
              <span className='text-zinc-200 font-medium'>Nobaar.com</span>, fintech &amp; crowdfunding platform{' '}
              <span className='text-zinc-200 font-medium'>Zinvo.ir</span>, and interactive 3D WebGL experiences with React Three Fiber.
            </p>
          </FadeIn>

          {/* Key Value Highlights */}
          <FadeIn delay={0.2}>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1'>
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className='p-3.5 rounded-xl glass-panel-subtle border border-white/5 hover:border-teal-500/30 transition-all'
                >
                  <div className='flex items-center gap-2 text-xs sm:text-sm font-semibold text-white mb-1'>
                    <CheckCircle2 size={16} className='text-teal-400 shrink-0' />
                    <span>{item.label}</span>
                  </div>
                  <p className='text-xs text-zinc-400 pl-6'>{item.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Metric Stats */}
          <FadeIn delay={0.25}>
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/10'>
              {stats.map((stat) => (
                <div key={stat.label} className='text-center sm:text-left'>
                  <div className='text-2xl sm:text-3xl font-extrabold text-teal-400 tracking-tight'>
                    {stat.value}
                  </div>
                  <div className='text-xs text-zinc-400 uppercase tracking-wider mt-1'>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Action Link */}
          <FadeIn delay={0.3}>
            <div className='flex flex-wrap items-center gap-3 pt-1'>
              <Link
                href='/about'
                className='inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-500 text-black font-semibold text-sm hover:bg-teal-400 transition-all active:scale-95 group'
              >
                <span>View Full Career Timeline</span>
                <ArrowRight
                  size={16}
                  className='group-hover:translate-x-1 transition-transform'
                />
              </Link>
              <Link
                href='/resume'
                className='inline-flex items-center gap-2 px-5 py-3 rounded-full glass-panel-subtle text-zinc-200 font-semibold text-sm hover:text-teal-300 hover:border-teal-500/30 transition-all active:scale-95'
              >
                <span>Printable CV</span>
              </Link>
            </div>
          </FadeIn>
        </div>

        {/* Right Column: Interactive Multi-Tab IDE Console */}
        <div className='lg:col-span-5 relative flex justify-center'>
          <FadeIn delay={0.15} direction='left'>
            <InteractiveIdeCard />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
