import { ImageResponse } from 'next/og';
import { PERSONAL_INFO } from '@/lib/constants/navigation';

export const runtime = 'edge';
export const alt = 'Abolfazl Omrani — Frontend Architect & Creative Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const pills = ['Next.js', 'React 19', 'TypeScript', 'Three.js / WebGL', 'Tailwind CSS'];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#090a0f',
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(45, 212, 191, 0.22), transparent 50%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.14), transparent 45%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 20px',
              borderRadius: '999px',
              backgroundColor: 'rgba(20, 184, 166, 0.12)',
              border: '1px solid rgba(45, 212, 191, 0.35)',
              color: '#5eead4',
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '0.06em',
            }}
          >
            <span>●</span>
            <span>OPEN FOR HIGH-IMPACT ROLES &amp; PROJECTS</span>
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '22px',
              color: '#a1a1aa',
              fontWeight: 600,
            }}
          >
            abolfazl.omrani.ir
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            maxWidth: '960px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '74px',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#ffffff',
            }}
          >
            {PERSONAL_INFO.name}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '38px',
              fontWeight: 700,
              color: '#2dd4bf',
              lineHeight: 1.2,
            }}
          >
            Frontend Architect &amp; React / Next.js Engineer
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '24px',
              color: '#a1a1aa',
              lineHeight: 1.45,
              maxWidth: '880px',
            }}
          >
            5+ years delivering enterprise logistics systems, corporate fintech platforms, developer CLIs, and 60 FPS 3D WebGL experiences.
          </div>
        </div>

        {/* Bottom Stack Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '28px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div style={{ display: 'flex', gap: '12px' }}>
            {pills.map((pill) => (
              <div
                key={pill}
                style={{
                  display: 'flex',
                  padding: '10px 18px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  color: '#e4e4e7',
                  fontSize: '19px',
                  fontWeight: 600,
                }}
              >
                {pill}
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '20px',
              color: '#5eead4',
              fontWeight: 700,
            }}
          >
            12+ Production Works →
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
