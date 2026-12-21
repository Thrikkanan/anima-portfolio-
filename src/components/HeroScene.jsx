import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import characterUrl from '../assets/hero-character.webp';

/* Classic 3D simplex noise (Ashima Arts / Ian McEwan, MIT) */
const NOISE_GLSL = `
vec3 mod289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v){
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

/* ------------------------------------------------------------------
   Particle aura — a noise-displaced shell that wraps the character
   and bursts outward as the hero scrolls away.
------------------------------------------------------------------- */
const PARTICLE_VERT = `
uniform float uTime;
uniform float uSize;
uniform float uPixelRatio;
uniform float uScroll;
attribute float aSeed;
varying float vNoise;
varying float vSeed;
${NOISE_GLSL}
void main() {
  vec3 dir = normalize(position);
  float t = uTime * 0.2;
  float n1 = snoise(dir * 1.45 + vec3(0.0, t, 0.0));
  float n2 = snoise(dir * 3.4 + vec3(t * 1.5, 2.1, -t * 0.7));
  float n3 = snoise(dir * 6.8 + vec3(1.7, -t * 1.9, 0.0));
  float disp = n1 * 0.52 + n2 * 0.2 + n3 * 0.06;

  float radius = 1.95 + disp + uScroll * (0.35 + aSeed * 0.85);

  /* gentle swirl around the vertical axis */
  float ang = disp * 0.5 + uTime * 0.035;
  float c = cos(ang);
  float s = sin(ang);
  dir.xz = mat2(c, -s, s, c) * dir.xz;

  vec3 pos = dir * radius;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.45 + aSeed) * uPixelRatio * (7.0 / -mv.z);

  vNoise = n1 + n2 * 0.5;
  vSeed = aSeed;
}
`;

const PARTICLE_FRAG = `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
varying float vNoise;
varying float vSeed;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  float a = pow(smoothstep(0.5, 0.0, d), 2.3);
  float m = smoothstep(-0.55, 0.85, vNoise);
  vec3 col = mix(uColorA, uColorB, m);
  col = mix(col, uColorC, smoothstep(0.88, 1.0, vSeed) * 0.9);
  gl_FragColor = vec4(col, a * (0.5 + 0.5 * m));
}
`;

/* ------------------------------------------------------------------
   Character — the cutout art rendered on a floating plane.
   Handles the hologram materialise intro, rim-light shimmer, slice
   glitch on entry/exit and the 2.5D pointer look-around.
------------------------------------------------------------------- */
const CHAR_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const CHAR_FRAG = `
uniform sampler2D uTex;
uniform float uTime;
uniform float uIntro;
uniform float uScroll;
uniform float uOpacity;
uniform vec2 uPointer;
varying vec2 vUv;

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453123); }

void main() {
  vec2 uv = vUv;

  /* 2.5D look-around: nudge the art against the pointer */
  uv += uPointer * vec2(0.012, -0.007);

  /* horizontal slice jitter while materialising / leaving */
  float settle = smoothstep(0.72, 1.0, uIntro);
  float leaving = smoothstep(0.34, 0.56, uScroll) * (1.0 - smoothstep(0.80, 1.0, uScroll));
  float glitch = max(1.0 - settle, leaving * 0.85);
  float slice = floor(uv.y * 46.0);
  uv.x += (hash(slice + floor(uTime * 24.0) * 0.37) - 0.5) * 0.05 * glitch;

  /* chromatic split only while glitching */
  float split = 0.011 * glitch;
  vec3 col;
  col.r = texture2D(uTex, uv + vec2(split, 0.0)).r;
  col.g = texture2D(uTex, uv).g;
  col.b = texture2D(uTex, uv - vec2(split, 0.0)).b;
  float texA = texture2D(uTex, uv).a;

  float lum = dot(col, vec3(0.299, 0.587, 0.114));

  /* violet rim / backlight mask */
  float violet = smoothstep(0.06, 0.42, col.b - col.g) * smoothstep(0.05, 0.45, lum);

  /* living rim-light shimmer */
  float wave = sin(uTime * 1.7 + vUv.y * 18.0 + vUv.x * 7.0);
  col += vec3(0.50, 0.30, 1.0) * violet * (0.12 + 0.12 * wave);

  /* pointer lights up the rim on the hovered side */
  float side = clamp(0.5 + (uPointer.x * (vUv.x - 0.5) + uPointer.y * (vUv.y - 0.5)) * 1.6, 0.0, 1.0);
  col += violet * vec3(0.30, 0.16, 0.55) * side * 0.45;

  /* materialise bottom-up: shoulders first, hair last */
  float appear = smoothstep(0.0, 0.28, uIntro * 1.3 - vUv.y * 0.55);

  /* light scan sweeping up during the intro */
  float scan = exp(-pow((vUv.y - (uIntro * 1.25 - 0.05)) * 16.0, 2.0)) * (1.0 - settle);
  col += vec3(0.72, 0.52, 1.0) * scan * 0.85;

  float alpha = texA * appear * (1.0 - smoothstep(0.58, 1.0, uScroll)) * uOpacity;
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}
`;

const HALO_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const HALO_FRAG = `
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = pow(smoothstep(1.0, 0.0, d), 2.6) * uOpacity;
  gl_FragColor = vec4(uColor, a);
}
`;

const DUST_VERT = `
uniform float uTime;
uniform float uPixelRatio;
uniform float uSize;
attribute float aSeed;
varying float vAlpha;
void main() {
  vec3 pos = position;
  float ang = uTime * 0.025;
  float c = cos(ang);
  float s = sin(ang);
  pos.xz = mat2(c, -s, s, c) * pos.xz;
  pos.y += sin(uTime * 0.45 + aSeed * 42.0) * 0.2;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.4 + aSeed) * uPixelRatio * (7.0 / -mv.z);
  vAlpha = 0.3 + 0.7 * (0.5 + 0.5 * sin(uTime * 1.5 + aSeed * 60.0));
}
`;

const DUST_FRAG = `
uniform vec3 uColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = pow(smoothstep(0.5, 0.0, d), 2.6) * vAlpha;
  gl_FragColor = vec4(uColor, a * 0.85);
}
`;

/* intrinsic aspect ratio of the processed cutout (hero-character.webp) */
const CHAR_ASPECT = 1312 / 1199;
const MOBILE_BREAKPOINT = 860;
const INTRO_DELAY = 0.18;
const INTRO_DURATION = 1.75;

export default function HeroScene() {
  const containerRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7);

    const root = new THREE.Group();
    scene.add(root);

    /* aura = halo + particles + dust, scaled around the character */
    const aura = new THREE.Group();
    root.add(aura);

    /* ---------- soft halo behind the character ---------- */
    const haloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color('#6a2cf2') },
        uOpacity: { value: 0.5 },
      },
      vertexShader: HALO_VERT,
      fragmentShader: HALO_FRAG,
    });
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 10.5), haloMat);
    halo.position.z = -1.8;
    halo.renderOrder = 1;
    aura.add(halo);

    /* ---------- the character cutout ---------- */
    const charUniforms = {
      uTex: { value: null },
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uScroll: { value: 0 },
      uOpacity: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };
    const charMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: charUniforms,
      vertexShader: CHAR_VERT,
      fragmentShader: CHAR_FRAG,
    });
    const charMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), charMat);
    charMesh.renderOrder = 3;
    charMesh.frustumCulled = false;
    root.add(charMesh);

    let disposed = false;
    const texture = new THREE.TextureLoader().load(
      characterUrl,
      () => {
        if (disposed) return;
        charUniforms.uOpacity.value = 1;
        /* with reduced motion there is no loop running — paint one frame */
        if (reduceMotion) draw(0);
      },
      undefined,
      () => {
        if (!disposed) setFallback(true);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    charUniforms.uTex.value = texture;

    /* ---------- particle shell (fibonacci sphere) ---------- */
    const small = window.innerWidth < MOBILE_BREAKPOINT;
    const COUNT = small ? 4600 : 8200;
    const dirs = new Float32Array(COUNT * 3);
    const seeds = new Float32Array(COUNT);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i += 1) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      dirs[i * 3] = Math.cos(theta) * r;
      dirs[i * 3 + 1] = y;
      dirs[i * 3 + 2] = Math.sin(theta) * r;
      seeds[i] = Math.random();
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(dirs, 3));
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    pGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);

    const particlesMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: 2.9 },
        uPixelRatio: { value: dpr() },
        uScroll: { value: 0 },
        uColorA: { value: new THREE.Color('#5226e0') },
        uColorB: { value: new THREE.Color('#c9a8ff') },
        uColorC: { value: new THREE.Color('#ff9ae6') },
      },
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
    });
    const particles = new THREE.Points(pGeo, particlesMat);
    particles.frustumCulled = false;
    particles.renderOrder = 2;
    aura.add(particles);

    /* ---------- drifting dust around the character ---------- */
    const DUST = small ? 700 : 1300;
    const dustPos = new Float32Array(DUST * 3);
    const dustSeed = new Float32Array(DUST);
    for (let i = 0; i < DUST; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = 2.5 + Math.pow(Math.random(), 0.75) * 3.6;
      dustPos[i * 3] = Math.cos(a) * r;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * (0.35 + (r - 2.5) * 0.42);
      dustPos[i * 3 + 2] = Math.sin(a) * r;
      dustSeed[i] = Math.random();
    }
    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dGeo.setAttribute('aSeed', new THREE.BufferAttribute(dustSeed, 1));
    dGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);

    const dustMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: 2.0 },
        uPixelRatio: { value: dpr() },
        uColor: { value: new THREE.Color('#e2d1ff') },
      },
      vertexShader: DUST_VERT,
      fragmentShader: DUST_FRAG,
    });
    const dust = new THREE.Points(dGeo, dustMat);
    dust.frustumCulled = false;
    dust.renderOrder = 4;
    aura.add(dust);

    /* ---------- state ---------- */
    const layout = { x: 0, y: 0, shell: 0.92, charW: 3.6, charH: 3.3 };
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let elapsed = 0;
    let rafId = 0;
    let inView = true;

    const updateLayout = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const pr = dpr();
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      particlesMat.uniforms.uPixelRatio.value = pr;
      dustMat.uniforms.uPixelRatio.value = pr;

      const visibleH =
        2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const visibleW = visibleH * camera.aspect;
      const worldPerPx = visibleW / w;

      const mobile = w < MOBILE_BREAKPOINT;
      let planeWpx;
      let centerXpx;
      let centerYpx;

      if (mobile) {
        /* centred between the name and the rotating role */
        planeWpx = Math.min(w * 0.86, h * 0.4 * CHAR_ASPECT);
        centerXpx = w * 0.5;
        centerYpx = h * 0.585;
        particlesMat.uniforms.uSize.value = 2.3;
        dustMat.uniforms.uSize.value = 1.8;
      } else {
        /* sit in the free space to the right of the big name */
        const heroRect = container.getBoundingClientRect();
        let textRight = 0;
        /* the name is a block element, so measure its inline word spans */
        const textEls = [
          ...document.querySelectorAll('.hero__name .line > span'),
          ...document.querySelectorAll('.hero__blurb'),
        ];
        for (const el of textEls) {
          const r = el.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            textRight = Math.max(textRight, r.right - heroRect.left);
          }
        }
        const left = Math.max(textRight + w * 0.02, w * 0.5);
        const right = w * 0.972;
        const avail = Math.max(right - left, w * 0.28);
        /* silhouette bounds measured from the cutout, as a fraction of its
           width from the centre: hair −0.220…+0.233, opaque shoulders
           −0.338…+0.408 (further down they are faded out anyway) */
        planeWpx = Math.min(w * 0.44, h * 0.7 * CHAR_ASPECT, avail / 0.68);
        const minCenter = left + 0.235 * planeWpx;
        const maxCenter = right - 0.412 * planeWpx;
        const lo = Math.min(minCenter, maxCenter);
        const hi = Math.max(minCenter, maxCenter);
        centerXpx = THREE.MathUtils.clamp((left + right) * 0.5, lo, hi);
        centerYpx = h * 0.535;
        particlesMat.uniforms.uSize.value = 2.9;
        dustMat.uniforms.uSize.value = 2.0;
      }

      layout.charW = planeWpx * worldPerPx;
      layout.charH = layout.charW / CHAR_ASPECT;
      layout.x = (centerXpx - w * 0.5) * worldPerPx;
      layout.y = (h * 0.5 - centerYpx) * worldPerPx;
      /* particle aura hugs the character at every size */
      layout.shell = THREE.MathUtils.clamp(layout.charW / 3.25, 0.5, 0.95);
    };

    const draw = (dt) => {
      elapsed += dt;
      const time = elapsed;

      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;

      const scrollFrac = THREE.MathUtils.clamp(
        window.scrollY / Math.max(1, window.innerHeight),
        0,
        1.2,
      );

      /* materialise: 0 → 1 with easeOutCubic */
      const introT = reduceMotion
        ? 1
        : THREE.MathUtils.clamp((time - INTRO_DELAY) / INTRO_DURATION, 0, 1);
      const intro = 1 - Math.pow(1 - introT, 3);

      const bob = Math.sin(time * 0.9) * 0.05 * intro;
      const drift = Math.sin(time * 0.45) * 0.03 * intro;

      root.position.set(layout.x + drift, layout.y + bob - scrollFrac * 0.9, 0);

      aura.scale.setScalar(layout.shell * (0.86 + 0.14 * intro));
      aura.rotation.y = pointer.x * 0.4 + Math.sin(time * 0.12) * 0.12;
      aura.rotation.x = -pointer.y * 0.26 + 0.05;

      /* character: rise + settle, gentle float, tilt toward the pointer */
      const introScale = 0.9 + 0.1 * intro;
      charMesh.scale.set(layout.charW * introScale, layout.charH * introScale, 1);
      charMesh.position.y = (1 - intro) * -0.32 + Math.sin(time * 0.75 + 0.6) * 0.035;
      charMesh.rotation.y = pointer.x * 0.26 + Math.sin(time * 0.42) * 0.045;
      charMesh.rotation.x = -pointer.y * 0.13 + Math.sin(time * 0.55 + 1.2) * 0.018;
      charMesh.rotation.z = Math.sin(time * 0.5) * 0.012 - pointer.x * 0.015;

      charUniforms.uTime.value = time;
      charUniforms.uIntro.value = intro;
      charUniforms.uScroll.value = scrollFrac;
      charUniforms.uPointer.value.set(pointer.x, pointer.y);

      particlesMat.uniforms.uTime.value = time;
      particlesMat.uniforms.uScroll.value = scrollFrac;
      dustMat.uniforms.uTime.value = time;
      haloMat.uniforms.uOpacity.value = (0.44 + Math.sin(time * 0.8) * 0.05) * (0.5 + 0.5 * intro);

      camera.position.x = pointer.x * 0.32;
      camera.position.y = -pointer.y * 0.22;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    let lastNow = 0;
    const loop = (now) => {
      rafId = requestAnimationFrame(loop);
      if (!inView || document.hidden) {
        lastNow = now;
        return;
      }
      const dt = lastNow ? Math.min((now - lastNow) / 1000, 0.05) : 1 / 60;
      lastNow = now;
      draw(dt);
    };

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    /* pause when the hero is scrolled away */
    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          inView = entries[0].isIntersecting;
          if (inView && reduceMotion) draw(0);
        },
        { threshold: 0.01 },
      );
      io.observe(container);
    }

    updateLayout();

    if (reduceMotion) {
      draw(0);
    } else {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      rafId = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      updateLayout();
      if (reduceMotion) draw(0);
    });
    ro.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (io) io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      texture.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      });
      renderer.dispose();
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, []);

  return (
    <div ref={containerRef} className={`hero__canvas${fallback ? ' is-fallback' : ''}`}>
      {fallback && (
        <img className="hero__char-fallback" src={characterUrl} alt="" aria-hidden="true" />
      )}
    </div>
  );
}
