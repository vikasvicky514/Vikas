import { useEffect, useRef } from 'react';

interface SkillCategory {
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Java', 'Python', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frontend',
    skills: ['React.js', 'Redux', 'Next.js', 'Tailwind CSS', 'Material UI', 'Webpack', 'Jest'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'GraphQL', 'Microservices'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'DynamoDB'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Terraform'],
  },
  {
    title: 'Certifications',
    skills: ['AWS Certified Developer - Associate', 'Meta Front-End Developer'],
  },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            cardsRef.current.forEach((card, i) => {
              if (card) {
                setTimeout(() => {
                  card.style.opacity = '1';
                  card.style.transform = 'translateY(0) rotateX(0)';
                }, i * 100);
              }
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        background: '#050505',
        paddingTop: 120,
        paddingBottom: 120,
        overflow: 'hidden',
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
            marginBottom: 16,
            fontWeight: 500,
          }}
        >
          Technical Arsenal
        </div>
        <h2
          style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.02em',
            marginBottom: 64,
          }}
        >
          Skills
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 20,
            perspective: '1200px',
          }}
        >
          {skillCategories.map((category, i) => (
            <div
              key={i}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 12,
                padding: 28,
                opacity: 0,
                transform: 'translateY(40px) rotateX(8deg)',
                transition: 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s ease',
                transformOrigin: 'center bottom',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = 'rgba(0,240,255,0.25)';
                el.style.transform = 'translateY(-4px) rotateX(0deg)';
                el.style.boxShadow = '0 12px 40px rgba(0,240,255,0.05)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = 'rgba(255,255,255,0.06)';
                el.style.transform = 'translateY(0) rotateX(0deg)';
                el.style.boxShadow = 'none';
              }}
            >
              <h3
                style={{
                  fontSize: 14,
                  textTransform: 'uppercase' as const,
                  letterSpacing: '0.15em',
                  color: 'rgba(0,240,255,0.8)',
                  fontWeight: 500,
                  marginBottom: 16,
                }}
              >
                {category.title}
              </h3>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 8,
                }}
              >
                {category.skills.map((skill, j) => (
                  <span
                    key={j}
                    style={{
                      fontSize: 13,
                      padding: '6px 14px',
                      borderRadius: 6,
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: 'rgba(255,255,255,0.8)',
                      transition: 'all 0.3s ease',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.background = 'rgba(0,240,255,0.08)';
                      el.style.borderColor = 'rgba(0,240,255,0.3)';
                      el.style.color = '#00F0FF';
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.background = 'rgba(255,255,255,0.04)';
                      el.style.borderColor = 'rgba(255,255,255,0.08)';
                      el.style.color = 'rgba(255,255,255,0.8)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
