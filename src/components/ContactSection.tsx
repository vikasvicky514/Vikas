import { useEffect, useRef, useState } from 'react';

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        background: '#050505',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: 120,
        paddingBottom: 60,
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
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 80,
          }}
        >
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(24px, 3vw, 36px)',
                fontWeight: 500,
                lineHeight: 1.2,
                color: '#ffffff',
                letterSpacing: '-0.01em',
                marginBottom: 24,
              }}
            >
              Let&apos;s build the future.
            </h2>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.7,
                color: 'rgba(255,255,255,0.5)',
                maxWidth: 400,
              }}
            >
              I&apos;m a Full-Stack Software Engineer with 4+ years of experience
              designing and shipping production-grade web applications. Currently
              based in San Jose, CA and open to new opportunities.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
              transition: 'opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  textTransform: 'uppercase' as const,
                  letterSpacing: '0.2em',
                  color: 'rgba(0,240,255,0.5)',
                  marginBottom: 8,
                }}
              >
                Email
              </div>
              <a
                href="mailto:Vikasvicky514@gmail.com"
                className="clickable"
                style={{
                  fontSize: 16,
                  color: '#ffffff',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#00F0FF'; }}
                onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = '#ffffff'; }}
              >
                Vikasvicky514@gmail.com
              </a>
            </div>

            <div>
              <div
                style={{
                  fontSize: 11,
                  textTransform: 'uppercase' as const,
                  letterSpacing: '0.2em',
                  color: 'rgba(0,240,255,0.5)',
                  marginBottom: 8,
                }}
              >
                Phone
              </div>
              <a
                href="tel:856-244-0545"
                className="clickable"
                style={{
                  fontSize: 16,
                  color: '#ffffff',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#00F0FF'; }}
                onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = '#ffffff'; }}
              >
                856-244-0545
              </a>
            </div>

            <div>
              <div
                style={{
                  fontSize: 11,
                  textTransform: 'uppercase' as const,
                  letterSpacing: '0.2em',
                  color: 'rgba(0,240,255,0.5)',
                  marginBottom: 8,
                }}
              >
                Social
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                {['GitHub', 'LinkedIn'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="clickable"
                    style={{
                      fontSize: 14,
                      color: 'rgba(255,255,255,0.6)',
                      textDecoration: 'none',
                      transition: 'color 0.3s ease',
                    }}
                    onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#00F0FF'; }}
                    onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.6)'; }}
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: 11,
                  textTransform: 'uppercase' as const,
                  letterSpacing: '0.2em',
                  color: 'rgba(0,240,255,0.5)',
                  marginBottom: 8,
                }}
              >
                Status
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: '#00F0FF',
                    boxShadow: '0 0 8px rgba(0,240,255,0.5)',
                    animation: 'pulse 2s ease-in-out infinite',
                  }}
                />
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>
                  Currently accepting new challenges
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 80,
            paddingTop: 32,
            borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: 'rgba(255,255,255,0.3)',
              letterSpacing: '0.05em',
            }}
          >
            &copy; 2024 Vikas Rapolu. All rights reserved.
          </span>
          <span
            style={{
              fontSize: 12,
              color: 'rgba(255,255,255,0.3)',
              letterSpacing: '0.05em',
            }}
          >
            Built with React & Three.js
          </span>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
      `}</style>
    </section>
  );
}
