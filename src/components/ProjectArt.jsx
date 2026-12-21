/* Self-contained generative cover art for each project.
   No image files needed — every case study gets its own SVG scene. */

function IsoCube({ x, y, s, top, left, right }) {
  const w = s * 0.866;
  const h = s * 0.5;
  return (
    <g>
      <polygon
        points={`${x},${y - s} ${x + w},${y - h} ${x},${y} ${x - w},${y - h}`}
        fill={top}
      />
      <polygon
        points={`${x - w},${y - h} ${x},${y} ${x},${y + s} ${x - w},${y + h}`}
        fill={left}
      />
      <polygon
        points={`${x + w},${y - h} ${x},${y} ${x},${y + s} ${x + w},${y + h}`}
        fill={right}
      />
      <polyline
        points={`${x - w},${y - h} ${x},${y} ${x + w},${y - h}`}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.28"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <line x1={x} y1={y} x2={x} y2={y + s} stroke="#000" strokeOpacity="0.2" strokeWidth="1" />
    </g>
  );
}

function Sparkle({ x, y, r, fill = '#fff', opacity = 1 }) {
  const k = r * 0.24;
  return (
    <path
      d={`M${x} ${y - r} Q${x + k} ${y - k} ${x + r} ${y} Q${x + k} ${y + k} ${x} ${y + r} Q${x - k} ${y + k} ${x - r} ${y} Q${x - k} ${y - k} ${x} ${y - r}Z`}
      fill={fill}
      opacity={opacity}
    />
  );
}

export default function ProjectArt({ variant, uid, lines, label }) {
  const id = (name) => `${uid}-${name}`;
  const u = (name) => `url(#${id(name)})`;
  const lineA = lines?.[0] || 'SHOW';
  const lineB = lines?.[1] || 'REEL';
  const topLabel = label || 'MOTION / EDIT';

  /* ------------------------------------------------------------ ORB */
  if (variant === 'orb') {
    const stars = [
      [148, 148, 2.2, 0.8],
      [236, 452, 1.8, 0.55],
      [318, 124, 1.5, 0.5],
      [692, 138, 2, 0.7],
      [790, 468, 2.2, 0.6],
      [862, 176, 1.6, 0.5],
      [612, 486, 1.4, 0.5],
      [404, 492, 1.8, 0.45],
      [756, 300, 1.5, 0.6],
      [212, 300, 1.3, 0.5],
    ];
    return (
      <svg className="art" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id={id('bg')} cx="50%" cy="48%" r="80%">
            <stop offset="0" stopColor="#1d1140" />
            <stop offset="0.55" stopColor="#0c0719" />
            <stop offset="1" stopColor="#06040b" />
          </radialGradient>
          <radialGradient id={id('glow')} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#8b5cff" stopOpacity="0.8" />
            <stop offset="0.45" stopColor="#6b3af0" stopOpacity="0.28" />
            <stop offset="1" stopColor="#6b3af0" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('core')} cx="36%" cy="30%" r="74%">
            <stop offset="0" stopColor="#fbf5ff" />
            <stop offset="0.22" stopColor="#c7a4ff" />
            <stop offset="0.55" stopColor="#6a3bf0" />
            <stop offset="0.86" stopColor="#2a0e7a" />
            <stop offset="1" stopColor="#12063a" />
          </radialGradient>
          <linearGradient id={id('ring')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c2a4ff" />
            <stop offset="0.5" stopColor="#ffffff" />
            <stop offset="1" stopColor="#ff8fe0" />
          </linearGradient>
          <radialGradient id={id('dot')} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.35" stopColor="#ffd0f4" />
            <stop offset="1" stopColor="#ff7ae0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1000" height="620" fill={u('bg')} />
        {stars.map(([x, y, r, o], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={o} />
        ))}
        <circle cx="500" cy="310" r="325" fill={u('glow')} />
        <ellipse cx="500" cy="310" rx="250" ry="240" fill="none" stroke="#c2a4ff" strokeOpacity="0.16" strokeDasharray="2 10" />
        <ellipse cx="500" cy="310" rx="310" ry="66" fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="1.2" transform="rotate(12 500 310)" />
        <ellipse cx="500" cy="310" rx="390" ry="96" fill="none" stroke={u('ring')} strokeOpacity="0.6" strokeWidth="1.6" transform="rotate(-16 500 310)" />
        <ellipse cx="500" cy="310" rx="390" ry="96" fill="none" stroke="#fff" strokeOpacity="0.07" strokeWidth="16" transform="rotate(-16 500 310)" />
        <circle cx="500" cy="310" r="150" fill={u('core')} />
        <circle cx="500" cy="310" r="170" fill="none" stroke="#fff" strokeOpacity="0.16" />
        <ellipse cx="452" cy="238" rx="52" ry="26" fill="#fff" opacity="0.14" transform="rotate(-32 452 238)" />
        <circle cx="876" cy="202" r="26" fill={u('dot')} />
        <circle cx="876" cy="202" r="5" fill="#fff" />
        <circle cx="124" cy="418" r="4" fill="#c2a4ff" />
        <Sparkle x={770} y={128} r={12} fill="#e9dcff" opacity={0.9} />
        <Sparkle x={212} y={178} r={9} fill="#ffb4ec" opacity={0.8} />
      </svg>
    );
  }

  /* ----------------------------------------------------------- BLOB */
  if (variant === 'blob') {
    return (
      <svg className="art" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={id('bg')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#200d26" />
            <stop offset="0.55" stopColor="#120818" />
            <stop offset="1" stopColor="#08050d" />
          </linearGradient>
          <radialGradient id={id('g1')} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ff8a4c" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ff8a4c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('g2')} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ff4d9d" stopOpacity="0.7" />
            <stop offset="1" stopColor="#ff4d9d" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('g3')} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#8b5cff" stopOpacity="0.6" />
            <stop offset="1" stopColor="#8b5cff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('core')} cx="34%" cy="26%" r="82%">
            <stop offset="0" stopColor="#fff3d6" />
            <stop offset="0.26" stopColor="#ffb26b" />
            <stop offset="0.62" stopColor="#ff5c8a" />
            <stop offset="0.88" stopColor="#c02a9a" />
            <stop offset="1" stopColor="#6d1a7a" />
          </radialGradient>
          <linearGradient id={id('ring')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffd9a0" />
            <stop offset="1" stopColor="#ff6aa8" />
          </linearGradient>
        </defs>
        <rect width="1000" height="620" fill={u('bg')} />
        <circle cx="260" cy="150" r="290" fill={u('g1')} />
        <circle cx="780" cy="480" r="300" fill={u('g2')} />
        <circle cx="730" cy="140" r="220" fill={u('g3')} />
        <circle cx="500" cy="318" r="235" fill="none" stroke="#fff" strokeOpacity="0.1" strokeDasharray="3 12" />
        <ellipse cx="500" cy="330" rx="280" ry="86" fill="none" stroke={u('ring')} strokeOpacity="0.5" strokeWidth="1.6" transform="rotate(-14 500 310)" />
        {/* ears */}
        <path d="M392 212 L368 116 L466 168 Z" fill="#ff6c86" stroke="#ff6c86" strokeWidth="20" strokeLinejoin="round" />
        <path d="M608 212 L632 116 L534 168 Z" fill="#ff6c86" stroke="#ff6c86" strokeWidth="20" strokeLinejoin="round" />
        <path d="M400 190 L388 142 L438 166 Z" fill="#ffd0c0" opacity="0.75" />
        <path d="M600 190 L612 142 L562 166 Z" fill="#ffd0c0" opacity="0.75" />
        {/* glossy blob body */}
        <path
          d="M500 162 C 594 158 656 232 648 322 C 641 408 584 476 500 474 C 414 472 356 414 354 322 C 352 226 408 168 500 162 Z"
          fill={u('core')}
        />
        <ellipse cx="438" cy="244" rx="64" ry="28" fill="#fff" opacity="0.5" transform="rotate(-30 438 244)" />
        <ellipse cx="566" cy="420" rx="54" ry="14" fill="#fff" opacity="0.14" transform="rotate(-18 566 420)" />
        <Sparkle x={262} y={196} r={16} fill="#ffe9c9" opacity={0.95} />
        <Sparkle x={748} y={214} r={12} fill="#ffe9c9" opacity={0.85} />
        <Sparkle x={716} y={446} r={10} fill="#ffd0e8" opacity={0.8} />
        <Sparkle x={300} y={452} r={9} fill="#fff" opacity={0.65} />
        <circle cx="790" cy="330" r="5" fill="#ffe0b8" opacity="0.8" />
        <circle cx="212" cy="330" r="4" fill="#ffb4ec" opacity="0.8" />
      </svg>
    );
  }

  /* ---------------------------------------------------------- WAVES */
  if (variant === 'waves') {
    return (
      <svg className="art" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#07192b" />
            <stop offset="0.55" stopColor="#070d1f" />
            <stop offset="1" stopColor="#06050f" />
          </linearGradient>
          <radialGradient id={id('moon')} cx="42%" cy="38%" r="65%">
            <stop offset="0" stopColor="#f0fdff" />
            <stop offset="0.45" stopColor="#7fe6fb" />
            <stop offset="0.85" stopColor="#3b82f6" stopOpacity="0.35" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('glow')} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#22d3ee" stopOpacity="0.45" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id('w1')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset="0.5" stopColor="#3b82f6" />
            <stop offset="1" stopColor="#8b5cff" />
          </linearGradient>
          <linearGradient id={id('w2')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#2563eb" />
            <stop offset="0.55" stopColor="#6d5dfc" />
            <stop offset="1" stopColor="#c084fc" />
          </linearGradient>
          <linearGradient id={id('w3')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#312e81" />
            <stop offset="1" stopColor="#0b1026" />
          </linearGradient>
        </defs>
        <rect width="1000" height="620" fill={u('bg')} />
        <circle cx="686" cy="188" r="200" fill={u('glow')} />
        <circle cx="686" cy="188" r="96" fill="none" stroke="#7dd3fc" strokeOpacity="0.25" />
        <circle cx="686" cy="188" r="126" fill="none" stroke="#7dd3fc" strokeOpacity="0.12" />
        <circle cx="686" cy="188" r="62" fill={u('moon')} />
        <g fill="#fff">
          <circle cx="212" cy="140" r="2" opacity="0.7" />
          <circle cx="304" cy="212" r="1.5" opacity="0.5" />
          <circle cx="420" cy="128" r="1.8" opacity="0.6" />
          <circle cx="826" cy="284" r="2" opacity="0.6" />
          <circle cx="250" cy="292" r="1.4" opacity="0.5" />
        </g>
        {/* back wave */}
        <path d="M-20 342 C 150 250 280 420 450 352 C 620 284 720 220 1020 312 L1020 640 L-20 640 Z" fill={u('w1')} opacity="0.82" />
        <path d="M-20 342 C 150 250 280 420 450 352 C 620 284 720 220 1020 312" fill="none" stroke="#c9f6ff" strokeWidth="2" strokeOpacity="0.85" />
        {/* middle wave */}
        <path d="M-20 408 C 180 336 310 478 490 414 C 670 350 800 306 1020 386 L1020 640 L-20 640 Z" fill={u('w2')} opacity="0.86" />
        <path d="M-20 408 C 180 336 310 478 490 414 C 670 350 800 306 1020 386" fill="none" stroke="#dcd0ff" strokeWidth="1.8" strokeOpacity="0.7" />
        {/* front wave */}
        <path d="M-20 480 C 200 428 330 540 530 478 C 730 418 830 446 1020 498 L1020 640 L-20 640 Z" fill={u('w3')} />
        <path d="M-20 480 C 200 428 330 540 530 478 C 730 418 830 446 1020 498" fill="none" stroke="#8ea6ff" strokeWidth="1.6" strokeOpacity="0.6" />
        <g fill="#a5f3fc">
          <circle cx="132" cy="492" r="4" opacity="0.8" />
          <circle cx="868" cy="470" r="5" opacity="0.7" />
          <circle cx="642" cy="452" r="3" opacity="0.7" />
        </g>
      </svg>
    );
  }

  /* ---------------------------------------------------------- CUBES */
  if (variant === 'cubes') {
    return (
      <svg className="art" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id={id('bg')} cx="50%" cy="46%" r="78%">
            <stop offset="0" stopColor="#1a1038" />
            <stop offset="0.55" stopColor="#0c081b" />
            <stop offset="1" stopColor="#06050c" />
          </radialGradient>
          <radialGradient id={id('glow')} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#7c4dff" stopOpacity="0.62" />
            <stop offset="1" stopColor="#7c4dff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id('beam')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a87cff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#a87cff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ff8fe0" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1000" height="620" fill={u('bg')} />
        {/* faint isometric grid */}
        <g stroke="#a87cff" strokeOpacity="0.1" strokeWidth="1">
          {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
            <line key={`a${k}`} x1={500 + k * 150 - 520} y1={310 + k * 86 - 26} x2={500 + k * 150 + 520} y2={310 + k * 86 + 26} />
          ))}
          {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
            <line key={`b${k}`} x1={500 + k * 150 - 520} y1={310 - k * 86 + 26} x2={500 + k * 150 + 520} y2={310 - k * 86 - 26} />
          ))}
        </g>
        <circle cx="500" cy="300" r="330" fill={u('glow')} />
        <polygon points="150,90 240,90 140,520 50,520" fill={u('beam')} opacity="0.35" />
        <ellipse cx="500" cy="398" rx="290" ry="46" fill={u('glow')} />

        {/* pyramid of cubes — back row first */}
        <IsoCube x={375} y={308} s={66} top="#c7d2fe" left="#6366f1" right="#3730a3" />
        <IsoCube x={625} y={308} s={66} top="#a5f3fc" left="#22d3ee" right="#0e7490" />
        <IsoCube x={500} y={308} s={66} top="#ddd6fe" left="#8b5cf6" right="#4c1d95" />
        <IsoCube x={437} y={272} s={66} top="#bae6fd" left="#38bdf8" right="#1d4ed8" />
        <IsoCube x={563} y={272} s={66} top="#fbcfe8" left="#ec4899" right="#9d174d" />
        <IsoCube x={500} y={236} s={66} top="#f3e8ff" left="#a855f7" right="#6d28d9" />

        {/* floating accent cubes */}
        <IsoCube x={250} y={178} s={24} top="#fbcfe8" left="#ec4899" right="#831843" />
        <IsoCube x={762} y={196} s={20} top="#bae6fd" left="#38bdf8" right="#1e40af" />
        <Sparkle x={238} y={330} r={10} fill="#e9dcff" opacity={0.85} />
        <Sparkle x={776} y={366} r={8} fill="#ffb4ec" opacity={0.8} />
        <circle cx="330" cy="140" r="3" fill="#fff" opacity="0.7" />
        <circle cx="690" cy="128" r="2.4" fill="#fff" opacity="0.6" />
        <circle cx="716" cy="440" r="3" fill="#c2a4ff" opacity="0.7" />
      </svg>
    );
  }

  /* ----------------------------------------------------------- TYPE */
  if (variant === 'type') {
    return (
      <svg className="art" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={id('bg')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#170c16" />
            <stop offset="0.55" stopColor="#0f0a17" />
            <stop offset="1" stopColor="#08060e" />
          </linearGradient>
          <radialGradient id={id('g1')} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ff8a4c" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ff8a4c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('g2')} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#8b5cff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#8b5cff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id('stroke')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffc79a" />
            <stop offset="0.5" stopColor="#ff8a4c" />
            <stop offset="1" stopColor="#a87cff" />
          </linearGradient>
          <linearGradient id={id('fill')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff7ed" />
            <stop offset="0.32" stopColor="#ffc79a" />
            <stop offset="0.66" stopColor="#ff8a4c" />
            <stop offset="1" stopColor="#b07cff" />
          </linearGradient>
          <linearGradient id={id('bar')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff8a4c" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <rect width="1000" height="620" fill={u('bg')} />
        <circle cx="790" cy="140" r="250" fill={u('g1')} />
        <circle cx="210" cy="500" r="270" fill={u('g2')} />
        <g transform="rotate(24 500 310)">
          <rect x="742" y="-140" width="66" height="900" fill={u('bar')} opacity="0.85" />
          <rect x="822" y="-140" width="14" height="900" fill="#fff" opacity="0.25" />
        </g>
        <line x1="110" y1="118" x2="890" y2="118" stroke="#fff" strokeOpacity="0.16" />
        <line x1="110" y1="508" x2="890" y2="508" stroke="#fff" strokeOpacity="0.16" />
        <text x="110" y="98" fontFamily="'Geist Mono Variable', ui-monospace, monospace" fontSize="15" letterSpacing="4" fill="#ffb37a">
          {topLabel}
        </text>
        <text x="890" y="98" textAnchor="end" fontFamily="'Geist Mono Variable', ui-monospace, monospace" fontSize="15" letterSpacing="4" fill="#d8c9ff">
          ©2024
        </text>
        <text
          x="500"
          y="292"
          textAnchor="middle"
          fontFamily="'Clash Display', 'Geist Variable', sans-serif"
          fontWeight="700"
          fontSize="176"
          letterSpacing="-4"
          fill="none"
          stroke={u('stroke')}
          strokeWidth="2.6"
        >
          {lineA}
        </text>
        <text
          x="500"
          y="452"
          textAnchor="middle"
          fontFamily="'Clash Display', 'Geist Variable', sans-serif"
          fontWeight="700"
          fontSize="176"
          letterSpacing="-4"
          fill={u('fill')}
        >
          {lineB}
        </text>
        <text x="110" y="540" fontFamily="'Geist Mono Variable', ui-monospace, monospace" fontSize="14" letterSpacing="5" fill="#b9b2c2">
          CUT / MOTION / SOUND
        </text>
        <text x="890" y="540" textAnchor="end" fontFamily="'Geist Mono Variable', ui-monospace, monospace" fontSize="14" letterSpacing="5" fill="#ffb37a">
          ↗ 03
        </text>
      </svg>
    );
  }

  /* ---------------------------------------------------------- RINGS */
  return (
    <svg className="art" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#071620" />
          <stop offset="0.5" stopColor="#070b1a" />
          <stop offset="1" stopColor="#0d0718" />
        </linearGradient>
        <radialGradient id={id('glow')} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#4f46e5" stopOpacity="0.6" />
          <stop offset="0.6" stopColor="#0ea5e9" stopOpacity="0.14" />
          <stop offset="1" stopColor="#4f46e5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('r1')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="0.5" stopColor="#818cf8" />
          <stop offset="1" stopColor="#f472b6" />
        </linearGradient>
        <linearGradient id={id('r2')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="0.5" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#5eead4" />
        </linearGradient>
        <radialGradient id={id('coin')} cx="34%" cy="30%" r="72%">
          <stop offset="0" stopColor="#fffbe6" />
          <stop offset="0.35" stopColor="#ffd166" />
          <stop offset="0.8" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#92400e" />
        </radialGradient>
      </defs>
      <rect width="1000" height="620" fill={u('bg')} />
      <circle cx="500" cy="310" r="340" fill={u('glow')} />
      <circle cx="500" cy="310" r="262" fill="none" stroke="#fff" strokeOpacity="0.1" strokeDasharray="3 11" />
      <ellipse cx="500" cy="310" rx="332" ry="186" fill="none" stroke={u('r1')} strokeWidth="24" strokeOpacity="0.9" transform="rotate(-24 500 310)" />
      <ellipse cx="500" cy="310" rx="332" ry="186" fill="none" stroke="#fff" strokeWidth="2" strokeOpacity="0.25" transform="rotate(-24 500 310)" />
      <ellipse cx="500" cy="310" rx="252" ry="138" fill="none" stroke={u('r2')} strokeWidth="17" strokeOpacity="0.9" transform="rotate(16 500 310)" />
      <ellipse cx="500" cy="310" rx="178" ry="96" fill="none" stroke={u('r1')} strokeWidth="12" strokeOpacity="0.9" transform="rotate(-44 500 310)" />
      <ellipse cx="500" cy="310" rx="108" ry="58" fill="none" stroke={u('r2')} strokeWidth="8" strokeOpacity="0.95" transform="rotate(28 500 310)" />
      <circle cx="500" cy="310" r="36" fill={u('coin')} />
      <circle cx="500" cy="310" r="44" fill="none" stroke="#ffe9a8" strokeOpacity="0.5" />
      <circle cx="500" cy="310" r="22" fill="none" stroke="#7c2d12" strokeOpacity="0.5" strokeWidth="3" />
      {/* floating coins */}
      <circle cx="234" cy="176" r="15" fill={u('coin')} />
      <circle cx="778" cy="428" r="11" fill={u('coin')} />
      <circle cx="806" cy="168" r="7" fill="#fde68a" opacity="0.85" />
      <circle cx="196" cy="446" r="6" fill="#fde68a" opacity="0.7" />
      <ellipse cx="800" cy="196" rx="34" ry="12" fill="none" stroke="#5eead4" strokeOpacity="0.4" transform="rotate(-20 800 196)" />
      <Sparkle x={286} y={262} r={9} fill="#d8c9ff" opacity={0.8} />
      <Sparkle x={722} y={294} r={11} fill="#bae6fd" opacity={0.85} />
    </svg>
  );
}
