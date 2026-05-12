import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ADVECTION_VERT = `
varying vec2 v_uv;
void main() {
  v_uv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

const ADVECTION_FRAG = `
precision mediump float;
uniform sampler2D uPrevState;
uniform vec2 uResolution;
uniform vec4 iMouse;
uniform float uBrushSize;
uniform float uBrushStrength;
uniform float uFluidDecay;
uniform float uTrailLength;
uniform float uStopDecay;
uniform float uPointerActive;
varying vec2 v_uv;

vec3 encode(vec3 v) { return v / 0.8 + 0.5; }
vec3 decode(vec3 v) { return (v - 0.5) * 0.8; }

vec3 getPointerVelocity(vec2 uv, vec2 mousePos, vec2 mouseVel, float brushSize, float aspectRatio) {
  vec2 toPointer = uv - mousePos;
  toPointer.x = toPointer.x * aspectRatio;
  float dist = length(toPointer);
  float strength = smoothstep(brushSize, 0.0, dist);
  mouseVel.x *= strength;
  mouseVel.y *= strength;
  return vec3(mouseVel, strength);
}

vec3 advect(sampler2D tex, vec2 uv, vec2 texelSize, float dt) {
  vec2 vel = decode(texture2D(tex, uv)).xy;
  vec2 pos = uv - vel * texelSize * dt;
  vec3 a = decode(texture2D(tex, pos));
  vec3 b = decode(texture2D(tex, pos + vec2(texelSize.x, 0.0)));
  vec3 c = decode(texture2D(tex, pos + vec2(0.0, texelSize.y)));
  vec3 d = decode(texture2D(tex, pos + texelSize));
  return mix(mix(a, b, fract(pos.x / texelSize.x)), mix(c, d, fract(pos.x / texelSize.x)), fract(pos.y / texelSize.y));
}

void main() {
  vec2 texel = 1.0 / uResolution;
  vec2 uv = v_uv;
  vec3 prev = decode(texture2D(uPrevState, uv));
  vec3 advected = advect(uPrevState, uv, texel, 1.0);
  vec3 state = mix(prev, advected, 0.8);
  vec2 mousePos = iMouse.xy;
  vec2 mouseVel = iMouse.zw;
  float aspect = uResolution.x / uResolution.y;
  if (uPointerActive > 0.5) {
    vec3 pointer = getPointerVelocity(uv, mousePos, mouseVel, uBrushSize, aspect);
    float pLen = length(pointer.xy);
    if (pLen > 6.0) {
      pointer.xy = pointer.xy / pLen * 6.0;
    }
    state.xy += pointer.xy * uBrushStrength * 2.5;
    state.z += pointer.z * uBrushStrength * 2.5;
  }
  state.xy *= uFluidDecay;
  state.z *= uTrailLength;
  state = clamp(state, -0.4, 0.4);
  gl_FragColor = vec4(encode(state), 1.0);
}
`;

const DIVERGENCE_FRAG = `
precision mediump float;
uniform sampler2D uPrevState;
uniform vec2 uResolution;
varying vec2 v_uv;

vec3 encode(vec3 v) { return v / 0.8 + 0.5; }
vec3 decode(vec3 v) { return (v - 0.5) * 0.8; }

float divergence(sampler2D tex, vec2 uv, vec2 texelSize) {
  vec3 right = decode(texture2D(tex, uv + vec2(texelSize.x, 0.0)));
  vec3 left = decode(texture2D(tex, uv - vec2(texelSize.x, 0.0)));
  vec3 up = decode(texture2D(tex, uv + vec2(0.0, texelSize.y)));
  vec3 down = decode(texture2D(tex, uv - vec2(0.0, texelSize.y)));
  return ((right.x - left.x) + (up.y - down.y)) * 0.5;
}

void main() {
  vec2 texel = 1.0 / uResolution;
  vec2 uv = v_uv;
  vec3 raw = decode(texture2D(uPrevState, uv));
  float div = divergence(uPrevState, uv, texel);
  raw.z = div * 0.5;
  vec2 vel = raw.xy;
  vec2 newVel = vel;
  float alpha = -1.0;
  float rBeta = 0.25;
  for (int i = 0; i < 16; i++) {
    float pRight = decode(texture2D(uPrevState, uv + vec2(texel.x, 0.0))).z;
    float pLeft = decode(texture2D(uPrevState, uv - vec2(texel.x, 0.0))).z;
    float pUp = decode(texture2D(uPrevState, uv + vec2(0.0, texel.y))).z;
    float pDown = decode(texture2D(uPrevState, uv - vec2(0.0, texel.y))).z;
    float p = (pRight + pLeft + pUp + pDown + alpha * div) * rBeta;
    newVel -= vec2(pRight - pLeft, pUp - pDown) * 0.5 * texel * 20.0;
  }
  raw.xy = newVel;
  raw = clamp(raw, -0.4, 0.4);
  gl_FragColor = vec4(encode(raw), 1.0);
}
`;

const DISPLAY_FRAG = `
precision mediump float;
uniform sampler2D u_fluid;
uniform sampler2D u_logo;
varying vec2 v_uv;
uniform vec2 u_resolution;

vec3 sampleFluidState(vec2 coord) {
  return (texture2D(u_fluid, coord).rgb - 0.5) * 0.8;
}

void main() {
  vec2 texel = 1.0 / u_resolution;
  vec3 fluidState = sampleFluidState(v_uv);
  vec2 displacedUV = v_uv + fluidState.xy * texel * (2.0 + 4.0 * fluidState.z);
  vec4 color = texture2D(u_logo, displacedUV);

  // Dark outline / drop shadow for text readability
  float outline = 0.0;
  vec2 offset = vec2(3.0);
  outline += texture2D(u_logo, displacedUV + vec2(offset.x * texel.x, 0.0)).a;
  outline += texture2D(u_logo, displacedUV - vec2(offset.x * texel.x, 0.0)).a;
  outline += texture2D(u_logo, displacedUV + vec2(0.0, offset.y * texel.y)).a;
  outline += texture2D(u_logo, displacedUV - vec2(0.0, offset.y * texel.y)).a;
  outline += texture2D(u_logo, displacedUV + vec2(offset.x * texel.x, offset.y * texel.y)).a;
  outline += texture2D(u_logo, displacedUV - vec2(offset.x * texel.x, offset.y * texel.y)).a;
  outline += texture2D(u_logo, displacedUV + vec2(offset.x * texel.x, -offset.y * texel.y)).a;
  outline += texture2D(u_logo, displacedUV - vec2(offset.x * texel.x, -offset.y * texel.y)).a;
  outline = clamp(outline, 0.0, 1.0);

  // Base background (dark teal)
  vec3 bgColor = vec3(0.02, 0.08, 0.08);
  vec3 outlineColor = vec3(0.0, 0.03, 0.04);

  // Composite: bg -> outline -> text
  vec3 finalColor = mix(bgColor, outlineColor, outline * (1.0 - color.a));
  finalColor = mix(finalColor, color.rgb, color.a);

  vec2 fluidVel = fluidState.xy;
  float speed = length(fluidVel);
  vec3 streak = vec3(0.0, 0.941, 1.0) * pow(speed, 1.5);
  finalColor += streak;

  gl_FragColor = vec4(finalColor, 1.0);
}
`;

export default function FluidBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0, prevX: 0, prevY: 0, active: false, lastMove: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const simW = Math.floor(window.innerWidth * 0.5);
    const simH = Math.floor(window.innerHeight * 0.5);

    const rtOpts: THREE.RenderTargetOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
    };
    let rtA = new THREE.WebGLRenderTarget(simW, simH, rtOpts);
    let rtB = new THREE.WebGLRenderTarget(simW, simH, rtOpts);

    const geo = new THREE.PlaneGeometry(2, 2);

    const advectionMat = new THREE.ShaderMaterial({
      vertexShader: ADVECTION_VERT,
      fragmentShader: ADVECTION_FRAG,
      uniforms: {
        uPrevState: { value: rtA.texture },
        uResolution: { value: new THREE.Vector2(simW, simH) },
        iMouse: { value: new THREE.Vector4(0, 0, 0, 0) },
        uBrushSize: { value: 0.03 },
        uBrushStrength: { value: 0.28 },
        uFluidDecay: { value: 0.98 },
        uTrailLength: { value: 0.88 },
        uStopDecay: { value: 0.84 },
        uPointerActive: { value: 0.0 },
      },
    });

    const divergenceMat = new THREE.ShaderMaterial({
      vertexShader: ADVECTION_VERT,
      fragmentShader: DIVERGENCE_FRAG,
      uniforms: {
        uPrevState: { value: rtB.texture },
        uResolution: { value: new THREE.Vector2(simW, simH) },
      },
    });

    const loader = new THREE.TextureLoader();
    const logoTexture = loader.load('/images/logo-text.png');
    logoTexture.minFilter = THREE.LinearFilter;
    logoTexture.magFilter = THREE.LinearFilter;

    const displayMat = new THREE.ShaderMaterial({
      vertexShader: ADVECTION_VERT,
      fragmentShader: DISPLAY_FRAG,
      uniforms: {
        u_fluid: { value: rtA.texture },
        u_logo: { value: logoTexture },
        u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      },
    });

    const quad = new THREE.Mesh(geo, displayMat);
    scene.add(quad);

    const onMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      mouseRef.current.prevX = mouseRef.current.x;
      mouseRef.current.prevY = mouseRef.current.y;
      mouseRef.current.x = e.clientX / window.innerWidth;
      mouseRef.current.y = 1.0 - e.clientY / window.innerHeight;
      mouseRef.current.active = true;
      mouseRef.current.lastMove = now;
    };

    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      const now = Date.now();
      const mouse = mouseRef.current;

      if (now - mouse.lastMove > 100) {
        mouse.active = false;
      }

      const velX = (mouse.x - mouse.prevX) * 60.0;
      const velY = (mouse.y - mouse.prevY) * 60.0;
      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;

      advectionMat.uniforms.uPrevState.value = rtA.texture;
      advectionMat.uniforms.iMouse.value.set(mouse.x, mouse.y, velX, velY);
      advectionMat.uniforms.uPointerActive.value = mouse.active ? 1.0 : 0.0;

      quad.material = advectionMat;
      renderer.setRenderTarget(rtB);
      renderer.render(scene, camera);

      divergenceMat.uniforms.uPrevState.value = rtB.texture;
      quad.material = divergenceMat;
      renderer.setRenderTarget(rtA);
      renderer.render(scene, camera);

      displayMat.uniforms.u_fluid.value = rtA.texture;
      quad.material = displayMat;
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      displayMat.uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafRef.current);
      rtA.dispose();
      rtB.dispose();
      renderer.dispose();
      geo.dispose();
      advectionMat.dispose();
      divergenceMat.dispose();
      displayMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
