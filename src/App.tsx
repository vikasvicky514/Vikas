import { useEffect, useState, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router';
import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import KineticTypography from './components/KineticTypography';
import SkillsSection from './components/SkillsSection';
import ProjectsCarousel from './components/ProjectsCarousel';
import ContactSection from './components/ContactSection';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

const FluidBackground = lazy(() => import('./components/FluidBackground'));

function Portfolio() {
  const [fluidLoaded, setFluidLoaded] = useState(false);

  useEffect(() => {
    document.title = 'Vikas Rapolu - Software Engineer';
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (meta) {
      meta.content = 'Full-Stack Software Engineer with 4+ years of experience in React, Node.js, and Java/Spring Boot. Building production-grade web applications.';
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setFluidLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: '#050505',
        color: '#ffffff',
      }}
    >
      <CustomCursor />
      <Navigation />

      {fluidLoaded && (
        <Suspense fallback={null}>
          <FluidBackground />
        </Suspense>
      )}

      <main>
        <HeroSection />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <KineticTypography />
          <SkillsSection />
          <ProjectsCarousel />
          <ContactSection />
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
