import { useEffect, useRef } from 'react';

const WORDS = [
  'DISTRIBUTED SYSTEMS',
  'HIGH PERFORMANCE APIS',
  'CLOUD INFRASTRUCTURE',
  'FRONTEND ARCHITECTURE',
  'REACT \u00b7 NODE \u00b7 SPRING BOOT',
  'AWS \u00b7 DOCKER \u00b7 KUBERNETES',
];

export default function KineticTypography() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const progressRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const slides = container.querySelectorAll<HTMLElement>('.kinetic-slide');
    const totalSlides = slides.length;

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const viewH = window.innerHeight;
      const sectionTop = rect.top;
      const sectionHeight = rect.height;

      const rawProgress = Math.max(0, Math.min(1, (viewH - sectionTop) / (viewH + sectionHeight)));
      progressRef.current = rawProgress;

      slides.forEach((slide, i) => {
        const slideStart = i / totalSlides;
        const slideEnd = (i + 1) / totalSlides;
        const localProgress = Math.max(0, Math.min(1, (rawProgress - slideStart) / (slideEnd - slideStart)));

        const letters = slide.querySelectorAll<HTMLElement>('.kinetic-letter');
        letters.forEach((letter, j) => {
          const delay = j * 0.04;
          const letterProgress = Math.max(0, Math.min(1, (localProgress - delay) / 0.3));

          if (letterProgress <= 0) {
            letter.style.transform = `translateX(${-100}%)`;
            letter.style.opacity = '0';
          } else if (letterProgress >= 1) {
            letter.style.transform = 'translateX(0%)';
            letter.style.opacity = '1';
          } else {
            const eased = letterProgress < 0.5
              ? 2 * letterProgress * letterProgress
              : 1 - Math.pow(-2 * letterProgress + 2, 2) / 2;
            const overshoot = Math.sin(letterProgress * Math.PI) * 0.1;
            letter.style.transform = `translateX(${(1 - eased) * -100 + overshoot * 5}%)`;
            letter.style.opacity = String(Math.min(1, letterProgress * 2));
          }
        });

        slide.style.opacity = localProgress > 0 && localProgress < 1 ? '1' : localProgress >= 1 ? '0.15' : '0';
      });

      rafRef.current = requestAnimationFrame(() => {});
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      id="experience"
      style={{
        position: 'relative',
        zIndex: 2,
        background: '#050505',
        paddingTop: 160,
        paddingBottom: 160,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          paddingLeft: 32,
          paddingRight: 32,
        }}
      >
        <div
          style={{
            fontSize: 11,
            textTransform: 'uppercase' as const,
            letterSpacing: '0.2em',
            color: 'rgba(0,240,255,0.6)',
            marginBottom: 48,
            fontWeight: 500,
          }}
        >
          Expertise
        </div>
      </div>

      <div
        ref={containerRef}
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          overflow: 'hidden',
        }}
      >
        {WORDS.map((word, wordIndex) => {
          const chars = word.split('');
          return (
            <div
              key={wordIndex}
              className="kinetic-slide"
              style={{
                width: '100%',
                overflow: 'hidden',
                paddingLeft: 32,
                paddingRight: 32,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  fontSize: 'clamp(40px, 8vw, 120px)',
                  fontWeight: 500,
                  textTransform: 'uppercase' as const,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                  color: '#ffffff',
                  whiteSpace: 'nowrap',
                }}
              >
                {chars.map((char, charIndex) => (
                  <span
                    key={charIndex}
                    className="kinetic-letter"
                    style={{
                      display: 'inline-block',
                      transform: 'translateX(-100%)',
                      opacity: 0,
                      transition: 'none',
                      willChange: 'transform, opacity',
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          maxWidth: 1200,
          margin: '80px auto 0',
          paddingLeft: 32,
          paddingRight: 32,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 32,
        }}
      >
        {[
          {
            company: 'Cisco Systems',
            role: 'Software Engineer',
            period: 'Jun 2024 - Present',
            highlights: [
              'Reduced API response time from ~600ms to ~220ms via Redis caching',
              'Built React + TypeScript component library adopted by 4 teams',
              'Architected event-driven AWS workflows saving 20+ hrs/week',
              'Raised deployment frequency from weekly to on-demand',
            ],
          },
          {
            company: 'Hexaware Technologies',
            role: 'Software Engineer',
            period: 'Jul 2021 - Aug 2022',
            highlights: [
              'Improved Lighthouse scores from ~55 to ~90 on migration project',
              'Raised backend test coverage from ~40% to ~80%',
              'Delivered features used by 10,000+ end users daily',
              'Received internal Spot Award for critical reporting feature',
            ],
          },
        ].map((exp, i) => (
          <div
            key={i}
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 12,
              padding: 32,
              transition: 'border-color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,240,255,0.2)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)';
            }}
          >
            <div
              style={{
                fontSize: 12,
                textTransform: 'uppercase' as const,
                letterSpacing: '0.15em',
                color: 'rgba(0,240,255,0.6)',
                marginBottom: 8,
              }}
            >
              {exp.period}
            </div>
            <h3
              style={{
                fontSize: 24,
                fontWeight: 700,
                marginBottom: 4,
                color: '#ffffff',
              }}
            >
              {exp.company}
            </h3>
            <div
              style={{
                fontSize: 14,
                color: 'rgba(255,255,255,0.5)',
                marginBottom: 20,
              }}
            >
              {exp.role}
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {exp.highlights.map((h, j) => (
                <li
                  key={j}
                  style={{
                    fontSize: 13,
                    lineHeight: 1.6,
                    color: 'rgba(255,255,255,0.7)',
                    paddingLeft: 16,
                    position: 'relative',
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 6,
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: 'rgba(0,240,255,0.5)',
                    }}
                  />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        style={{
          maxWidth: 1200,
          margin: '80px auto 0',
          paddingLeft: 32,
          paddingRight: 32,
        }}
      >
        <div
          style={{
            fontSize: 11,
            textTransform: 'uppercase' as const,
            letterSpacing: '0.2em',
            color: 'rgba(0,240,255,0.6)',
            marginBottom: 32,
            fontWeight: 500,
          }}
        >
          Education
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24,
          }}
        >
          {[
            {
              degree: 'M.S. Computer Science',
              school: 'Rowan University, NJ',
              period: 'Sep 2022 - May 2024',
            },
            {
              degree: 'B.Tech Electronics & Communication',
              school: 'Lovely Professional University, India',
              period: 'Aug 2017 - May 2021',
            },
          ].map((edu, i) => (
            <div
              key={i}
              style={{
                borderLeft: '2px solid rgba(0,240,255,0.3)',
                paddingLeft: 20,
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{edu.degree}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{edu.school}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>{edu.period}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
