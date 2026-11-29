import { ImageResponse } from 'next/og';
import { PROJECTS, getProjectBySlug } from '@/lib/constants/projects';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title ?? 'Portfolio Case Study';
  const category = project?.category ?? 'Web Application';
  const tagline =
    project?.tagline ?? 'Production architecture engineered by Abolfazl Omrani';
  const tags = project?.tags.slice(0, 5) ?? ['Next.js', 'React', 'TypeScript'];
  const metrics = project?.metrics.slice(0, 3) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 72px',
          backgroundColor: '#090a0f',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(45, 212, 191, 0.24), transparent 50%), radial-gradient(circle at 10% 90%, rgba(16, 185, 129, 0.14), transparent 45%)',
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
              padding: '10px 20px',
              borderRadius: '999px',
              backgroundColor: 'rgba(20, 184, 166, 0.14)',
              border: '1px solid rgba(45, 212, 191, 0.4)',
              color: '#5eead4',
              fontSize: '20px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            {category}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '22px',
              color: '#a1a1aa',
              fontWeight: 600,
            }}
          >
            abolfazl.omrani.ir/works/{slug}
          </div>
        </div>

        {/* Center Project Info */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '76px',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#ffffff',
            }}
          >
            {title}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '30px',
              color: '#d4d4d8',
              lineHeight: 1.35,
              maxWidth: '960px',
            }}
          >
            {tagline}
          </div>

          {metrics.length > 0 && (
            <div style={{ display: 'flex', gap: '20px', marginTop: '8px' }}>
              {metrics.map((m) => (
                <div
                  key={m.label}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '12px 22px',
                    borderRadius: '16px',
                    backgroundColor: 'rgba(20, 184, 166, 0.08)',
                    border: '1px solid rgba(45, 212, 191, 0.25)',
                  }}
                >
                  <span
                    style={{
                      fontSize: '26px',
                      fontWeight: 800,
                      color: '#2dd4bf',
                    }}
                  >
                    {m.value}
                  </span>
                  <span
                    style={{
                      fontSize: '15px',
                      color: '#a1a1aa',
                      textTransform: 'uppercase',
                    }}
                  >
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Stack & Author */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '26px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div style={{ display: 'flex', gap: '10px' }}>
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  display: 'flex',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  color: '#e4e4e7',
                  fontSize: '18px',
                  fontWeight: 600,
                }}
              >
                {tag}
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
            Abolfazl Omrani
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
