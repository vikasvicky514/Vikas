import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const CAROUSEL_VERT = `
uniform float uScrollSpeed;
uniform float uCurveStrength;
uniform float uCurveFrequency;
varying vec2 vUv;

void main() {
  vec3 pos = position;
  vec3 worldPos = (modelMatrix * vec4(position, 1.0)).xyz;
  float y = worldPos.y + 2.0;
  float xDisplacement = uCurveStrength * cos(y * uCurveFrequency);
  pos.x += xDisplacement;
  pos.x -= uCurveStrength;
  float yDisplacement = -sin(uv.x * 3.14159) * uScrollSpeed;
  pos.y += yDisplacement;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  vUv = uv;
}
`;

const CAROUSEL_FRAG = `
precision highp float;
uniform sampler2D uTexture;
uniform vec2 uPlaneSizes;
uniform vec2 uImageSizes;
uniform float uDarken;
uniform float uScratch;
uniform float uSepia;
uniform float uTime;
uniform sampler2D u_fluid;
varying vec2 vUv;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

void main() {
  vec2 ratio = vec2(
    min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
    min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
  );
  vec2 uv = vec2(
    vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
    vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
  );
  vec3 fluid = (texture2D(u_fluid, vUv).rgb - 0.5) * 0.8;
  uv += fluid.xy * 0.014;
  vec4 color = texture2D(uTexture, uv);
  float grain = random(vUv * vec2(uTime * 0.1, uTime)) * 0.12;
  color.rgb *= (1.0 - uDarken);
  color.r += uSepia * 0.2;
  color.g += uSepia * 0.1;
  color.b -= uSepia * 0.15;
  float edgeDarken = smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x) * smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
  color.rgb *= 0.7 + 0.3 * edgeDarken;
  color.rgb += grain - 0.06;
  float scratchX = random(vec2(floor(vUv.y * 50.0), uTime));
  if (scratchX > 0.98) {
    float scratchPos = fract(vUv.x + sin(uTime * 2.0) * 0.1);
    color.rgb *= 1.0 - smoothstep(0.0, 0.02, abs(scratchPos - 0.5)) * uScratch;
  }
  gl_FragColor = color;
}
`;

const projects = [
  {
    title: 'TaskFlow Platform',
    tech: 'React, Node.js, Express, PostgreSQL, AWS',
    description: 'Multi-tenant task management web app with JWT auth, role-based access control, and real-time WebSocket updates. Achieved 95+ Lighthouse score.',
    image: '/images/project-1.jpg',
  },
  {
    title: 'DevInsights Dashboard',
    tech: 'Next.js, TypeScript, Spring Boot, MongoDB',
    description: 'Developer analytics dashboard ingesting Git activity from GitHub APIs, visualizing PR throughput and review latency with Recharts.',
    image: '/images/project-2.jpg',
  },
  {
    title: 'Cloud Migration Suite',
    tech: 'Java, Spring Boot, React, AWS, Docker',
    description: 'Enterprise cloud migration tooling reducing API response times by 63%, with automated CI/CD pipelines and monitoring dashboards.',
    image: '/images/project-3.jpg',
  },
];

export default function ProjectsCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const rafRef = useRef<number>(0);
  const scrollRef = useRef({ current: 0, target: 0, prev: 0 });
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    const section = containerRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 3.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const group = new THREE.Group();
    scene.add(group);

    const loader = new THREE.TextureLoader();
    const meshes: THREE.Mesh[] = [];
    const planeW = 2.2;
    const planeH = 1.4;

    projects.forEach((project, i) => {
      const texture = loader.load(project.image);
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;

      const material = new THREE.ShaderMaterial({
        vertexShader: CAROUSEL_VERT,
        fragmentShader: CAROUSEL_FRAG,
        uniforms: {
          uTexture: { value: texture },
          uPlaneSizes: { value: new THREE.Vector2(planeW, planeH) },
          uImageSizes: { value: new THREE.Vector2(3, 2) },
          uDarken: { value: 0.15 },
          uScratch: { value: 0.3 },
          uSepia: { value: 0.1 },
          uTime: { value: 0 },
          uScrollSpeed: { value: 0 },
          uCurveStrength: { value: 0.35 },
          uCurveFrequency: { value: 0.8 },
          u_fluid: { value: new THREE.Texture() },
        },
        side: THREE.DoubleSide,
      });

      const geo = new THREE.PlaneGeometry(planeW, planeH, 32, 32);
      const mesh = new THREE.Mesh(geo, material);
      mesh.position.y = i * 1.7;
      group.add(mesh);
      meshes.push(mesh);
    });

    const onWheel = (e: WheelEvent) => {
      if (!isVisibleRef.current) return;
      scrollRef.current.target += e.deltaY * 0.003;
    };

    const checkVisibility = () => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      isVisibleRef.current = rect.top < window.innerHeight && rect.bottom > 0;
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('scroll', checkVisibility, { passive: true });
    checkVisibility();

    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      scrollRef.current.current += (scrollRef.current.target - scrollRef.current.current) * 0.08;
      const velocity = scrollRef.current.target - scrollRef.current.current;
      const clampedVelocity = Math.max(-0.15, Math.min(0.15, velocity));

      scrollRef.current.prev = scrollRef.current.current;

      group.position.y = -scrollRef.current.current * 2.5;

      meshes.forEach((mesh, i) => {
        const worldY = mesh.position.y + group.position.y;
        const mat = mesh.material as THREE.ShaderMaterial;
        mat.uniforms.uTime.value = elapsed;
        mat.uniforms.uScrollSpeed.value = clampedVelocity;

        if (worldY < -2.2) {
          mesh.position.y += 3 * 1.7;
        } else if (worldY > 2.2) {
          mesh.position.y -= 3 * 1.7;
        }

        const distFromCenter = Math.abs(worldY);
        const scale = Math.max(0.6, 1 - distFromCenter * 0.15);
        mesh.scale.setScalar(scale);
        mat.uniforms.uDarken.value = 0.15 + distFromCenter * 0.2;
      });

      renderer.render(scene, camera);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafRef.current);
      meshes.forEach((m) => {
        (m.material as THREE.ShaderMaterial).dispose();
        m.geometry.dispose();
      });
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="projects"
      ref={containerRef}
      style={{
        position: 'relative',
        zIndex: 2,
        background: '#050505',
        height: '120vh',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 48,
          left: 32,
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontSize: 11,
            textTransform: 'uppercase' as const,
            letterSpacing: '0.2em',
            color: 'rgba(0,240,255,0.6)',
            fontWeight: 500,
            marginBottom: 8,
          }}
        >
          Selected Work
        </div>
        <h2
          style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.02em',
          }}
        >
          Projects
        </h2>
      </div>

      <div
        ref={canvasContainerRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: '50%',
          right: 48,
          transform: 'translateY(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          maxWidth: 360,
        }}
      >
        {projects.map((project, i) => (
          <div
            key={i}
            style={{
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(0,240,255,0.15)',
              borderRadius: 8,
              padding: 24,
              transition: 'border-color 0.3s ease, transform 0.3s ease',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = 'rgba(0,240,255,0.4)';
              el.style.transform = 'translateX(-4px)';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = 'rgba(0,240,255,0.15)';
              el.style.transform = 'translateX(0)';
            }}
          >
            <h3
              style={{
                fontSize: 18,
                fontWeight: 600,
                marginBottom: 6,
                color: '#ffffff',
              }}
            >
              {project.title}
            </h3>
            <div
              style={{
                fontSize: 12,
                color: 'rgba(0,240,255,0.7)',
                marginBottom: 10,
                letterSpacing: '0.05em',
              }}
            >
              {project.tech}
            </div>
            <p
              style={{
                fontSize: 13,
                lineHeight: 1.5,
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
