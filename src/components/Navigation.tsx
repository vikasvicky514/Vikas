import { useAuth } from '@/hooks/useAuth';

function getOAuthUrl() {
  const kimiAuthUrl = import.meta.env.VITE_KIMI_AUTH_URL;
  const appID = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${kimiAuthUrl}/api/oauth/authorize`);
  url.searchParams.set("client_id", appID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "profile");
  url.searchParams.set("state", state);

  return url.toString();
}

export default function Navigation() {
  const { user, logout, isAuthenticated } = useAuth();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '24px 32px',
        pointerEvents: 'none',
      }}
    >
      <div style={{ pointerEvents: 'auto' }}>
        <span
          style={{
            fontSize: 12,
            textTransform: 'uppercase' as const,
            letterSpacing: '0.15em',
            color: '#ffffff',
            fontWeight: 500,
          }}
        >
          Vikas Rapolu
        </span>
      </div>

      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          pointerEvents: 'auto',
        }}
      >
        {['experience', 'projects', 'contact'].map((section) => (
          <button
            key={section}
            onClick={() => scrollToSection(section)}
            className="clickable"
            style={{
              background: 'none',
              border: 'none',
              fontSize: 12,
              textTransform: 'uppercase' as const,
              letterSpacing: '0.15em',
              color: '#ffffff',
              fontWeight: 400,
              fontFamily: 'inherit',
              padding: 0,
              opacity: 0.7,
              transition: 'opacity 0.3s ease',
            }}
            onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.opacity = '1'; }}
            onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.opacity = '0.7'; }}
          >
            {section}
          </button>
        ))}

        {isAuthenticated && user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 11, color: 'rgba(0,240,255,0.6)', letterSpacing: '0.05em' }}>
              {user.name || 'User'}
            </span>
            <button
              onClick={logout}
              className="clickable"
              style={{
                background: 'none',
                border: '1px solid rgba(255,255,255,0.2)',
                fontSize: 11,
                textTransform: 'uppercase' as const,
                letterSpacing: '0.1em',
                color: '#ffffff',
                fontWeight: 400,
                fontFamily: 'inherit',
                padding: '4px 12px',
                borderRadius: 4,
                opacity: 0.7,
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                const btn = e.target as HTMLButtonElement;
                btn.style.opacity = '1';
                btn.style.borderColor = 'rgba(0,240,255,0.4)';
              }}
              onMouseLeave={(e) => {
                const btn = e.target as HTMLButtonElement;
                btn.style.opacity = '0.7';
                btn.style.borderColor = 'rgba(255,255,255,0.2)';
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => { window.location.href = getOAuthUrl(); }}
            className="clickable"
            style={{
              background: 'none',
              border: '1px solid rgba(0,240,255,0.3)',
              fontSize: 11,
              textTransform: 'uppercase' as const,
              letterSpacing: '0.1em',
              color: '#00F0FF',
              fontWeight: 500,
              fontFamily: 'inherit',
              padding: '4px 12px',
              borderRadius: 4,
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              const btn = e.target as HTMLButtonElement;
              btn.style.background = 'rgba(0,240,255,0.1)';
              btn.style.borderColor = 'rgba(0,240,255,0.6)';
            }}
            onMouseLeave={(e) => {
              const btn = e.target as HTMLButtonElement;
              btn.style.background = 'none';
              btn.style.borderColor = 'rgba(0,240,255,0.3)';
            }}
          >
            Login
          </button>
        )}
      </nav>
    </header>
  );
}
