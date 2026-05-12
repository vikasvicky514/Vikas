<div align="center">

<!-- Animated Hero Banner -->
<svg width="100%" height="200" viewBox="0 0 800 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Gradient Definitions -->
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#00f0ff;stop-opacity:1">
        <animate attributeName="stop-color" values="#00f0ff;#0080ff;#00f0ff" dur="4s" repeatCount="indefinite" />
      </stop>
      <stop offset="100%" style="stop-color:#0080ff;stop-opacity:1">
        <animate attributeName="stop-color" values="#0080ff;#00f0ff;#0080ff" dur="4s" repeatCount="indefinite" />
      </stop>
    </linearGradient>
    
    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#00f0ff;stop-opacity:0.3" />
      <stop offset="50%" style="stop-color:#00f0ff;stop-opacity:0.8" />
      <stop offset="100%" style="stop-color:#00f0ff;stop-opacity:0.3" />
    </linearGradient>

    <!-- Glow Filter -->
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>

    <!-- Grid Pattern -->
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,240,255,0.08)" stroke-width="0.5"/>
    </pattern>
  </defs>

  <!-- Background -->
  <rect width="100%" height="100%" fill="#050505" />
  <rect width="100%" height="100%" fill="url(#grid)" />

  <!-- Animated Particles -->
  <circle cx="100" cy="50" r="2" fill="#00f0ff" opacity="0.6">
    <animate attributeName="cy" values="50;150;50" dur="6s" repeatCount="indefinite" />
    <animate attributeName="opacity" values="0.6;0.2;0.6" dur="3s" repeatCount="indefinite" />
  </circle>
  <circle cx="700" cy="80" r="1.5" fill="#00f0ff" opacity="0.4">
    <animate attributeName="cy" values="80;30;80" dur="5s" repeatCount="indefinite" />
    <animate attributeName="cx" values="700;650;700" dur="7s" repeatCount="indefinite" />
  </circle>
  <circle cx="300" cy="150" r="1" fill="#00f0ff" opacity="0.5">
    <animate attributeName="cy" values="150;100;150" dur="4s" repeatCount="indefinite" />
    <animate attributeName="cx" values="300;350;300" dur="5s" repeatCount="indefinite" />
  </circle>
  <circle cx="600" cy="40" r="2.5" fill="#00f0ff" opacity="0.3">
    <animate attributeName="cy" values="40;120;40" dur="8s" repeatCount="indefinite" />
  </circle>

  <!-- Animated Name Text -->
  <text x="400" y="95" font-family="'Segoe UI', system-ui, sans-serif" font-size="52" font-weight="800" fill="url(#grad1)" text-anchor="middle" filter="url(#glow)">
    VIKAS RAPOLU
    <animate attributeName="opacity" values="0.9;1;0.9" dur="3s" repeatCount="indefinite" />
  </text>

  <!-- Subtitle -->
  <text x="400" y="130" font-family="'Segoe UI', system-ui, sans-serif" font-size="18" font-weight="300" fill="rgba(0,240,255,0.7)" text-anchor="middle" letter-spacing="6">
    SOFTWARE ENGINEER
    <animate attributeName="opacity" values="0.6;1;0.6" dur="4s" repeatCount="indefinite" />
  </text>

  <!-- Decorative Lines -->
  <line x1="200" y1="155" x2="350" y2="155" stroke="url(#grad2)" stroke-width="1" opacity="0.6">
    <animate attributeName="x1" values="200;220;200" dur="3s" repeatCount="indefinite" />
  </line>
  <line x1="450" y1="155" x2="600" y2="155" stroke="url(#grad2)" stroke-width="1" opacity="0.6">
    <animate attributeName="x2" values="600;580;600" dur="3s" repeatCount="indefinite" />
  </line>

  <!-- Center Diamond -->
  <polygon points="400,148 404,155 400,162 396,155" fill="#00f0ff" opacity="0.8">
    <animateTransform attributeName="transform" type="rotate" from="0 400 155" to="360 400 155" dur="8s" repeatCount="indefinite" />
  </polygon>

  <!-- Animated Wave at Bottom -->
  <path fill="none" stroke="rgba(0,240,255,0.2)" stroke-width="1">
    <animate attributeName="d" 
      values="M0,180 Q100,170 200,180 T400,180 T600,180 T800,180;
              M0,180 Q100,190 200,180 T400,180 T600,180 T800,180;
              M0,180 Q100,170 200,180 T400,180 T600,180 T800,180" 
      dur="4s" repeatCount="indefinite" />
  </path>
</svg>

<br/>

<!-- Typing Animation SVG -->
<svg width="600" height="40" viewBox="0 0 600 40" xmlns="http://www.w3.org/2000/svg">
  <text x="300" y="28" font-family="'Courier New', monospace" font-size="16" fill="#00f0ff" text-anchor="middle">
    <tspan>Building production-grade web applications with </tspan>
    <tspan fill="#ffffff" font-weight="bold">React</tspan>
    <tspan>, </tspan>
    <tspan fill="#ffffff" font-weight="bold">Node.js</tspan>
    <tspan> &amp; </tspan>
    <tspan fill="#ffffff" font-weight="bold">Java/Spring Boot</tspan>
    <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
  </text>
</svg>

</div>

---

<div align="center">

<!-- Animated Divider -->
<svg width="100%" height="20" viewBox="0 0 800 20" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="10" x2="800" y2="10" stroke="url(#lineGrad)" stroke-width="1" opacity="0.3">
    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:transparent" />
      <stop offset="50%" style="stop-color:#00f0ff" />
      <stop offset="100%" style="stop-color:transparent" />
    </linearGradient>
  </line>
  <circle cx="400" cy="10" r="3" fill="#00f0ff" opacity="0.8">
    <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" />
    <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" repeatCount="indefinite" />
  </circle>
</svg>

</div>

## 🎯 About Me

```
┌─────────────────────────────────────────────────────────────┐
│  👨‍💻  Full-Stack Software Engineer                          │
│  🎓  M.S. Computer Science, Rowan University                 │
│  📍  New Jersey, USA                                         │
│  ⚡  4+ Years of Professional Experience                     │
└─────────────────────────────────────────────────────────────┘
```

> *"Transforming complex problems into elegant, scalable solutions. Passionate about distributed systems, 
> high-performance APIs, and cloud infrastructure that powers real-world applications."*

<br/>

<div align="center">

<!-- Tech Stack Orbit Animation -->
<svg width="500" height="280" viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="orbitGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#00f0ff;stop-opacity:0.1" />
      <stop offset="100%" style="stop-color:transparent;stop-opacity:0" />
    </radialGradient>
  </defs>

  <!-- Center -->
  <circle cx="250" cy="140" r="40" fill="url(#orbitGrad)" />
  <text x="250" y="135" font-family="system-ui" font-size="12" fill="#00f0ff" text-anchor="middle" font-weight="600">TECH</text>
  <text x="250" y="150" font-family="system-ui" font-size="12" fill="#00f0ff" text-anchor="middle" font-weight="600">STACK</text>

  <!-- Orbit Rings -->
  <ellipse cx="250" cy="140" rx="180" ry="80" fill="none" stroke="rgba(0,240,255,0.1)" stroke-width="1" stroke-dasharray="5,5">
    <animateTransform attributeName="transform" type="rotate" from="0 250 140" to="360 250 140" dur="30s" repeatCount="indefinite" />
  </ellipse>
  <ellipse cx="250" cy="140" rx="130" ry="55" fill="none" stroke="rgba(0,240,255,0.15)" stroke-width="1" stroke-dasharray="3,7">
    <animateTransform attributeName="transform" type="rotate" from="360 250 140" to="0 250 140" dur="20s" repeatCount="indefinite" />
  </ellipse>

  <!-- Orbiting Tech Icons (represented as glowing dots with labels) -->
  <!-- React -->
  <g>
    <circle r="8" fill="#00f0ff" opacity="0.9">
      <animateMotion path="M 250,140 m -180,0 a 180,80 0 1,1 360,0 a 180,80 0 1,1 -360,0" dur="12s" repeatCount="indefinite" />
    </circle>
    <text font-family="system-ui" font-size="10" fill="#00f0ff" text-anchor="middle">
      <animateMotion path="M 250,140 m -180,0 a 180,80 0 1,1 360,0 a 180,80 0 1,1 -360,0" dur="12s" repeatCount="indefinite" />
      <tspan dy="20">React</tspan>
    </text>
  </g>

  <!-- Node.js -->
  <g>
    <circle r="8" fill="#00f0ff" opacity="0.9">
      <animateMotion path="M 250,140 m -130,0 a 130,55 0 1,0 260,0 a 130,55 0 1,0 -260,0" dur="10s" repeatCount="indefinite" />
    </circle>
    <text font-family="system-ui" font-size="10" fill="#00f0ff" text-anchor="middle">
      <animateMotion path="M 250,140 m -130,0 a 130,55 0 1,0 260,0 a 130,55 0 1,0 -260,0" dur="10s" repeatCount="indefinite" />
      <tspan dy="20">Node.js</tspan>
    </text>
  </g>

  <!-- AWS -->
  <g>
    <circle r="6" fill="#0080ff" opacity="0.8">
      <animateMotion path="M 250,140 m -180,0 a 180,80 0 1,0 360,0 a 180,80 0 1,0 -360,0" dur="15s" repeatCount="indefinite" />
    </circle>
    <text font-family="system-ui" font-size="9" fill="#0080ff" text-anchor="middle">
      <animateMotion path="M 250,140 m -180,0 a 180,80 0 1,0 360,0 a 180,80 0 1,0 -360,0" dur="15s" repeatCount="indefinite" />
      <tspan dy="18">AWS</tspan>
    </text>
  </g>

  <!-- Docker -->
  <g>
    <circle r="6" fill="#0080ff" opacity="0.8">
      <animateMotion path="M 250,140 m -130,0 a 130,55 0 1,1 260,0 a 130,55 0 1,1 -260,0" dur="8s" repeatCount="indefinite" />
    </circle>
    <text font-family="system-ui" font-size="9" fill="#0080ff" text-anchor="middle">
      <animateMotion path="M 250,140 m -130,0 a 130,55 0 1,1 260,0 a 130,55 0 1,1 -260,0" dur="8s" repeatCount="indefinite" />
      <tspan dy="18">Docker</tspan>
    </text>
  </g>

  <!-- Java -->
  <g>
    <circle r="7" fill="#00f0ff" opacity="0.7">
      <animateMotion path="M 250,140 m -100,0 a 100,40 0 1,1 200,0 a 100,40 0 1,1 -200,0" dur="9s" repeatCount="indefinite" />
    </circle>
    <text font-family="system-ui" font-size="9" fill="#00f0ff" text-anchor="middle">
      <animateMotion path="M 250,140 m -100,0 a 100,40 0 1,1 200,0 a 100,40 0 1,1 -200,0" dur="9s" repeatCount="indefinite" />
      <tspan dy="18">Java</tspan>
    </text>
  </g>

  <!-- Spring Boot -->
  <g>
    <circle r="6" fill="#00f0ff" opacity="0.6">
      <animateMotion path="M 250,140 m -160,0 a 160,70 0 1,0 320,0 a 160,70 0 1,0 -320,0" dur="14s" repeatCount="indefinite" />
    </circle>
    <text font-family="system-ui" font-size="8" fill="#00f0ff" text-anchor="middle">
      <animateMotion path="M 250,140 m -160,0 a 160,70 0 1,0 320,0 a 160,70 0 1,0 -320,0" dur="14s" repeatCount="indefinite" />
      <tspan dy="16">Spring</tspan>
    </text>
  </g>
</svg>

</div>

## 🛠️ Technical Arsenal

<div align="center">

<!-- Skill Bars SVG -->
<svg width="700" height="320" viewBox="0 0 700 320" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skillGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#00f0ff" />
      <stop offset="100%" style="stop-color:#0080ff" />
    </linearGradient>
    <filter id="skillGlow">
      <feGaussianBlur stdDeviation="2" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Background Panel -->
  <rect x="20" y="10" width="660" height="300" rx="12" fill="rgba(0,240,255,0.03)" stroke="rgba(0,240,255,0.1)" stroke-width="1" />

  <!-- Title -->
  <text x="350" y="40" font-family="system-ui" font-size="16" fill="#00f0ff" text-anchor="middle" font-weight="600">SKILL LEVELS</text>

  <!-- React -->
  <text x="50" y="75" font-family="system-ui" font-size="12" fill="#ffffff" font-weight="500">React & TypeScript</text>
  <rect x="50" y="82" width="600" height="8" rx="4" fill="rgba(255,255,255,0.05)" />
  <rect x="50" y="82" width="0" height="8" rx="4" fill="url(#skillGrad)" filter="url(#skillGlow)">
    <animate attributeName="width" from="0" to="540" dur="1.5s" fill="freeze" />
  </rect>
  <text x="600" y="75" font-family="system-ui" font-size="11" fill="#00f0ff" text-anchor="end">90%</text>

  <!-- Node.js -->
  <text x="50" y="115" font-family="system-ui" font-size="12" fill="#ffffff" font-weight="500">Node.js & Express</text>
  <rect x="50" y="122" width="600" height="8" rx="4" fill="rgba(255,255,255,0.05)" />
  <rect x="50" y="122" width="0" height="8" rx="4" fill="url(#skillGrad)" filter="url(#skillGlow)">
    <animate attributeName="width" from="0" to="510" dur="1.5s" begin="0.2s" fill="freeze" />
  </rect>
  <text x="570" y="115" font-family="system-ui" font-size="11" fill="#00f0ff" text-anchor="end">85%</text>

  <!-- Java/Spring -->
  <text x="50" y="155" font-family="system-ui" font-size="12" fill="#ffffff" font-weight="500">Java / Spring Boot</text>
  <rect x="50" y="162" width="600" height="8" rx="4" fill="rgba(255,255,255,0.05)" />
  <rect x="50" y="162" width="0" height="8" rx="4" fill="url(#skillGrad)" filter="url(#skillGlow)">
    <animate attributeName="width" from="0" to="480" dur="1.5s" begin="0.4s" fill="freeze" />
  </rect>
  <text x="540" y="155" font-family="system-ui" font-size="11" fill="#00f0ff" text-anchor="end">80%</text>

  <!-- AWS/Cloud -->
  <text x="50" y="195" font-family="system-ui" font-size="12" fill="#ffffff" font-weight="500">AWS & Cloud Infrastructure</text>
  <rect x="50" y="202" width="600" height="8" rx="4" fill="rgba(255,255,255,0.05)" />
  <rect x="50" y="202" width="0" height="8" rx="4" fill="url(#skillGrad)" filter="url(#skillGlow)">
    <animate attributeName="width" from="0" to="450" dur="1.5s" begin="0.6s" fill="freeze" />
  </rect>
  <text x="510" y="195" font-family="system-ui" font-size="11" fill="#00f0ff" text-anchor="end">75%</text>

  <!-- Databases -->
  <text x="50" y="235" font-family="system-ui" font-size="12" fill="#ffffff" font-weight="500">PostgreSQL, MongoDB, Redis</text>
  <rect x="50" y="242" width="600" height="8" rx="4" fill="rgba(255,255,255,0.05)" />
  <rect x="50" y="242" width="0" height="8" rx="4" fill="url(#skillGrad)" filter="url(#skillGlow)">
    <animate attributeName="width" from="0" to="480" dur="1.5s" begin="0.8s" fill="freeze" />
  </rect>
  <text x="540" y="235" font-family="system-ui" font-size="11" fill="#00f0ff" text-anchor="end">80%</text>

  <!-- DevOps -->
  <text x="50" y="275" font-family="system-ui" font-size="12" fill="#ffffff" font-weight="500">Docker, Kubernetes, CI/CD</text>
  <rect x="50" y="282" width="600" height="8" rx="4" fill="rgba(255,255,255,0.05)" />
  <rect x="50" y="282" width="0" height="8" rx="4" fill="url(#skillGrad)" filter="url(#skillGlow)">
    <animate attributeName="width" from="0" to="420" dur="1.5s" begin="1.0s" fill="freeze" />
  </rect>
  <text x="480" y="275" font-family="system-ui" font-size="11" fill="#00f0ff" text-anchor="end">70%</text>
</svg>

</div>

## 💼 Professional Experience

<div align="center">

<table>
  <tr>
    <td width="50%">
      <h3 align="center">🏢 Cisco Systems</h3>
      <p align="center"><em>Software Engineer | Jun 2024 - Present</em></p>
      <ul>
        <li>⚡ Reduced API response time from ~600ms to ~220ms via Redis caching</li>
        <li>🧩 Built React + TypeScript component library adopted by 4 teams</li>
        <li>☁️ Architected event-driven AWS workflows saving 20+ hrs/week</li>
        <li>🚀 Raised deployment frequency from weekly to on-demand</li>
      </ul>
    </td>
    <td width="50%">
      <h3 align="center">🏢 Hexaware Technologies</h3>
      <p align="center"><em>Software Engineer | Jul 2021 - Aug 2022</em></p>
      <ul>
        <li>📈 Improved Lighthouse scores from ~55 to ~90 on migration project</li>
        <li>🧪 Raised backend test coverage from ~40% to ~80%</li>
        <li>👥 Delivered features used by 10,000+ end users daily</li>
        <li>🏆 Received internal Spot Award for critical reporting feature</li>
      </ul>
    </td>
  </tr>
</table>

</div>

## 🚀 Featured Projects

<div align="center">

<!-- Project Cards with SVG Borders -->
<svg width="100%" height="420" viewBox="0 0 900 420" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cardGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:rgba(0,240,255,0.15)" />
      <stop offset="100%" style="stop-color:rgba(0,128,255,0.05)" />
    </linearGradient>
    <linearGradient id="cardGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:rgba(0,128,255,0.15)" />
      <stop offset="100%" style="stop-color:rgba(0,240,255,0.05)" />
    </linearGradient>
    <linearGradient id="cardGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:rgba(0,240,255,0.1)" />
      <stop offset="100%" style="stop-color:rgba(128,0,255,0.05)" />
    </linearGradient>
  </defs>

  <!-- Card 1: TaskFlow -->
  <rect x="20" y="20" width="270" height="380" rx="16" fill="url(#cardGrad1)" stroke="rgba(0,240,255,0.2)" stroke-width="1" />
  <rect x="35" y="40" width="240" height="140" rx="8" fill="rgba(0,240,255,0.05)" />
  <text x="155" y="110" font-family="system-ui" font-size="14" fill="#00f0ff" text-anchor="middle" font-weight="600">🔄 TaskFlow Platform</text>
  <text x="40" y="210" font-family="system-ui" font-size="11" fill="#ffffff" font-weight="600">React, Node.js, Express, PostgreSQL, AWS</text>
  <text x="40" y="240" font-family="system-ui" font-size="11" fill="rgba(255,255,255,0.7)">
    <tspan x="40" dy="0">Multi-tenant task management web</tspan>
    <tspan x="40" dy="18">app with JWT auth, role-based</tspan>
    <tspan x="40" dy="18">access control, and real-time</tspan>
    <tspan x="40" dy="18">WebSocket updates.</tspan>
  </text>
  <text x="40" y="330" font-family="system-ui" font-size="10" fill="#00f0ff">✦ Achieved 95+ Lighthouse score</text>

  <!-- Card 2: DevInsights -->
  <rect x="315" y="20" width="270" height="380" rx="16" fill="url(#cardGrad2)" stroke="rgba(0,128,255,0.2)" stroke-width="1" />
  <rect x="330" y="40" width="240" height="140" rx="8" fill="rgba(0,128,255,0.05)" />
  <text x="450" y="110" font-family="system-ui" font-size="14" fill="#0080ff" text-anchor="middle" font-weight="600">📊 DevInsights Dashboard</text>
  <text x="335" y="210" font-family="system-ui" font-size="11" fill="#ffffff" font-weight="600">Next.js, TypeScript, Spring Boot, MongoDB</text>
  <text x="335" y="240" font-family="system-ui" font-size="11" fill="rgba(255,255,255,0.7)">
    <tspan x="335" dy="0">Developer analytics dashboard</tspan>
    <tspan x="335" dy="18">ingesting Git activity from GitHub</tspan>
    <tspan x="335" dy="18">APIs, visualizing PR throughput</tspan>
    <tspan x="335" dy="18">and review latency.</tspan>
  </text>
  <text x="335" y="330" font-family="system-ui" font-size="10" fill="#0080ff">✦ Real-time data visualization</text>

  <!-- Card 3: Cloud Migration -->
  <rect x="610" y="20" width="270" height="380" rx="16" fill="url(#cardGrad3)" stroke="rgba(0,240,255,0.15)" stroke-width="1" />
  <rect x="625" y="40" width="240" height="140" rx="8" fill="rgba(0,240,255,0.03)" />
  <text x="745" y="110" font-family="system-ui" font-size="14" fill="#00f0ff" text-anchor="middle" font-weight="600">☁️ Cloud Migration Suite</text>
  <text x="630" y="210" font-family="system-ui" font-size="11" fill="#ffffff" font-weight="600">Java, Spring Boot, React, AWS, Docker</text>
  <text x="630" y="240" font-family="system-ui" font-size="11" fill="rgba(255,255,255,0.7)">
    <tspan x="630" dy="0">Enterprise cloud migration tooling</tspan>
    <tspan x="630" dy="18">reducing API response times by 63%,</tspan>
    <tspan x="630" dy="18">with automated CI/CD pipelines</tspan>
    <tspan x="630" dy="18">and monitoring dashboards.</tspan>
  </text>
  <text x="630" y="330" font-family="system-ui" font-size="10" fill="#00f0ff">✦ 63% performance improvement</text>
</svg>

</div>

## 📊 GitHub Stats

<div align="center">

<!-- Animated Stats Grid -->
<svg width="700" height="200" viewBox="0 0 700 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="statGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:rgba(0,240,255,0.2)" />
      <stop offset="100%" style="stop-color:rgba(0,128,255,0.1)" />
    </linearGradient>
  </defs>

  <!-- Stat 1 -->
  <rect x="20" y="20" width="200" height="160" rx="12" fill="url(#statGrad)" stroke="rgba(0,240,255,0.15)" />
  <text x="120" y="70" font-family="system-ui" font-size="36" fill="#00f0ff" text-anchor="middle" font-weight="700">
    4+
    <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
  </text>
  <text x="120" y="100" font-family="system-ui" font-size="12" fill="rgba(255,255,255,0.6)" text-anchor="middle">Years Experience</text>

  <!-- Stat 2 -->
  <rect x="250" y="20" width="200" height="160" rx="12" fill="url(#statGrad)" stroke="rgba(0,240,255,0.15)" />
  <text x="350" y="70" font-family="system-ui" font-size="36" fill="#00f0ff" text-anchor="middle" font-weight="700">
    10K+
    <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" begin="0.5s" repeatCount="indefinite" />
  </text>
  <text x="350" y="100" font-family="system-ui" font-size="12" fill="rgba(255,255,255,0.6)" text-anchor="middle">Daily Users Served</text>

  <!-- Stat 3 -->
  <rect x="480" y="20" width="200" height="160" rx="12" fill="url(#statGrad)" stroke="rgba(0,240,255,0.15)" />
  <text x="580" y="70" font-family="system-ui" font-size="36" fill="#00f0ff" text-anchor="middle" font-weight="700">
    63%
    <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" begin="1s" repeatCount="indefinite" />
  </text>
  <text x="580" y="100" font-family="system-ui" font-size="12" fill="rgba(255,255,255,0.6)" text-anchor="middle">API Improvement</text>

  <!-- Decorative connecting lines -->
  <line x1="220" y1="100" x2="250" y2="100" stroke="rgba(0,240,255,0.2)" stroke-width="1" stroke-dasharray="4,4">
    <animate attributeName="stroke-dashoffset" values="0;8" dur="1s" repeatCount="indefinite" />
  </line>
  <line x1="450" y1="100" x2="480" y2="100" stroke="rgba(0,240,255,0.2)" stroke-width="1" stroke-dasharray="4,4">
    <animate attributeName="stroke-dashoffset" values="0;8" dur="1s" repeatCount="indefinite" />
  </line>
</svg>

</div>

## 🎓 Education

<div align="center">

| Degree | Institution | Period |
|:------:|:-----------:|:------:|
| 🎓 **M.S. Computer Science** | Rowan University, NJ | Sep 2022 - May 2024 |
| 🎓 **B.Tech Electronics & Communication** | Lovely Professional University, India | Aug 2017 - May 2021 |

</div>

---

<div align="center">

<!-- Animated Footer -->
<svg width="100%" height="120" viewBox="0 0 800 120" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="footerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:transparent" />
      <stop offset="50%" style="stop-color:#00f0ff;stop-opacity:0.5" />
      <stop offset="100%" style="stop-color:transparent" />
    </linearGradient>
  </defs>

  <!-- Top Line -->
  <line x1="100" y1="20" x2="700" y2="20" stroke="url(#footerGrad)" stroke-width="1" />

  <!-- Contact Text -->
  <text x="400" y="55" font-family="system-ui" font-size="20" fill="#00f0ff" text-anchor="middle" font-weight="600" filter="url(#glow)">
    Let's Build Something Amazing Together
  </text>

  <text x="400" y="80" font-family="system-ui" font-size="12" fill="rgba(255,255,255,0.5)" text-anchor="middle">
    📧 vikasvicky514@gmail.com | Open to opportunities & collaborations
  </text>

  <!-- Animated Pulsing Dots -->
  <circle cx="350" cy="100" r="4" fill="#00f0ff">
    <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
    <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
  </circle>
  <circle cx="400" cy="100" r="4" fill="#00f0ff">
    <animate attributeName="r" values="4;6;4" dur="2s" begin="0.3s" repeatCount="indefinite" />
    <animate attributeName="opacity" values="1;0.5;1" dur="2s" begin="0.3s" repeatCount="indefinite" />
  </circle>
  <circle cx="450" cy="100" r="4" fill="#00f0ff">
    <animate attributeName="r" values="4;6;4" dur="2s" begin="0.6s" repeatCount="indefinite" />
    <animate attributeName="opacity" values="1;0.5;1" dur="2s" begin="0.6s" repeatCount="indefinite" />
  </circle>

  <!-- Bottom Line -->
  <line x1="100" y1="115" x2="700" y2="115" stroke="url(#footerGrad)" stroke-width="1" />
</svg>

<br/>

**© 2024 Vikas Rapolu. All rights reserved.**

*Built with React, Three.js, and passion.* 🚀

</div>
