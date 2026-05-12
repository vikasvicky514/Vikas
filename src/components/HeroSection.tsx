import { useEffect, useRef, useState } from 'react';

export default function HeroSection() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      setScrollProgress(Math.min(scrollY / vh, 1));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const opacity = 1 - scrollProgress;

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1,
        opacity,
        pointerEvents: opacity < 0.1 ? 'none' : 'auto',
      }}
    >
      <div
        style={{
          position: 'absolute',
          bottom: 48,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <div
          style={{
            width: 16,
            height: 16,
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              width: '100%',
              height: 2,
              backgroundColor: 'rgba(255,255,255,0.4)',
              transform: 'translateY(-50%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              width: 2,
              height: '100%',
              backgroundColor: 'rgba(255,255,255,0.4)',
              transform: 'translateX(-50%)',
            }}
          />
        </div>
        <span
          style={{
            fontSize: 10,
            textTransform: 'uppercase' as const,
            letterSpacing: '0.2em',
            color: 'rgba(255,255,255,0.3)',
          }}
        >
          Scroll
        </span>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 48,
          left: 32,
          fontSize: 11,
          color: 'rgba(255,255,255,0.25)',
          letterSpacing: '0.1em',
        }}
      >
        Full-Stack Engineer
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 48,
          right: 32,
          fontSize: 11,
          color: 'rgba(255,255,255,0.25)',
          letterSpacing: '0.1em',
        }}
      >
        4+ Years Experience
      </div>
    </section>
  );
}
