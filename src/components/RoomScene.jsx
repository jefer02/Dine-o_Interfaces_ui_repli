
export default function RoomScene() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a332c" />
          <stop offset="55%" stopColor="#2a251f" />
          <stop offset="100%" stopColor="#1c1815" />
        </linearGradient>

        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b332a" />
          <stop offset="100%" stopColor="#181410" />
        </linearGradient>

        <linearGradient id="panelGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#463d34" />
          <stop offset="50%" stopColor="#332c25" />
          <stop offset="100%" stopColor="#241f1a" />
        </linearGradient>

        <linearGradient id="sofaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#514a42" />
          <stop offset="100%" stopColor="#2b2723" />
        </linearGradient>

        <linearGradient id="woodGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a98157" />
          <stop offset="100%" stopColor="#6b4f34" />
        </linearGradient>

        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffdca6" stopOpacity="0.75" />
          <stop offset="45%" stopColor="#f5c47c" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#f5c47c" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="rugGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6b6157" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#6b6157" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="curtainGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4d443b" />
          <stop offset="100%" stopColor="#2a241e" />
        </linearGradient>

        <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="tinyBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Muro y piso */}
      <rect x="0" y="0" width="1200" height="700" fill="url(#wallGrad)" />
      <rect x="0" y="700" width="1200" height="200" fill="url(#floorGrad)" />

      {/* Paneles del mueble de fondo */}
      <rect x="30" y="40" width="1010" height="620" fill="url(#panelGrad)" />
      <line x1="30" y1="90" x2="1040" y2="90" stroke="#0f0d0b" strokeOpacity="0.5" strokeWidth="2" />
      <line x1="235" y1="40" x2="235" y2="660" stroke="#0f0d0b" strokeOpacity="0.45" strokeWidth="2" />
      <line x1="760" y1="40" x2="760" y2="660" stroke="#0f0d0b" strokeOpacity="0.45" strokeWidth="2" />
      <line x1="30" y1="360" x2="1040" y2="360" stroke="#0f0d0b" strokeOpacity="0.35" strokeWidth="2" />

      {/* Nicho izquierdo con objeto */}
      <rect x="250" y="95" width="115" height="90" fill="#120f0d" />
      <ellipse cx="308" cy="150" rx="17" ry="26" fill="#8d8478" opacity="0.85" />
      <ellipse cx="308" cy="126" rx="17" ry="7" fill="#b3a99a" opacity="0.7" />

      {/* Nicho derecho con jarrón */}
      <rect x="778" y="95" width="262" height="230" fill="#120f0d" />
      <path
        d="M950 230 q-4 -46 12 -60 q-14 -8 -6 -18 h30 q8 10 -6 18 q16 14 12 60 z"
        fill="#cfc3ae"
        opacity="0.85"
      />
      <rect x="800" y="250" width="90" height="8" fill="#3a332c" opacity="0.7" />

      {/* Estanterías derecha */}
      <rect x="1000" y="360" width="150" height="300" fill="#151210" />
      <rect x="1000" y="360" width="150" height="6" fill="#4a4139" opacity="0.6" />
      <rect x="1000" y="470" width="150" height="6" fill="#4a4139" opacity="0.6" />
      <rect x="1000" y="580" width="150" height="6" fill="#4a4139" opacity="0.6" />

      {/* Cortina acanalada derecha */}
      <rect x="1150" y="0" width="50" height="760" fill="url(#curtainGrad)" />
      {Array.from({ length: 6 }).map((_, i) => (
        <line
          key={i}
          x1={1155 + i * 8}
          y1="0"
          x2={1155 + i * 8}
          y2="760"
          stroke="#0f0d0b"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
      ))}

      {/* Alfombra */}
      <ellipse cx="600" cy="810" rx="520" ry="120" fill="url(#rugGrad)" />

      {/* Sofá */}
      <g>
        <rect x="205" y="470" width="850" height="180" rx="18" fill="url(#sofaGrad)" />
        <rect x="230" y="560" width="800" height="110" rx="20" fill="#3d3833" />
        <rect x="255" y="545" width="360" height="34" rx="16" fill="#4b453e" opacity="0.8" />
        <rect x="640" y="545" width="360" height="34" rx="16" fill="#4b453e" opacity="0.8" />
        <rect x="205" y="530" width="60" height="140" rx="20" fill="#332e2a" />
        <rect x="995" y="530" width="60" height="140" rx="20" fill="#332e2a" />
      </g>

      {/* Canasto izquierdo */}
      <rect x="40" y="640" width="120" height="70" rx="10" fill="#241f1b" />
      <rect x="40" y="640" width="120" height="10" rx="5" fill="#3a332c" />

      {/* Mesa de centro ovalada */}
      <g>
        <ellipse cx="600" cy="835" rx="330" ry="42" fill="#000000" opacity="0.45" filter="url(#softBlur)" />
        <rect x="290" y="770" width="45" height="110" rx="12" fill="url(#woodGrad)" />
        <rect x="578" y="775" width="45" height="115" rx="12" fill="url(#woodGrad)" />
        <rect x="865" y="770" width="45" height="110" rx="12" fill="url(#woodGrad)" />
        <ellipse cx="600" cy="762" rx="330" ry="52" fill="url(#woodGrad)" />
        <ellipse cx="600" cy="756" rx="330" ry="52" fill="#c49a68" opacity="0.55" />
      </g>

      {/* Lámpara de pie */}
      <g>
        <ellipse cx="1105" cy="430" rx="200" ry="230" fill="url(#lampGlow)" filter="url(#softBlur)" />
        <rect x="1098" y="250" width="6" height="480" rx="3" fill="#c8a97a" />
        <ellipse cx="1101" cy="735" rx="55" ry="12" fill="#8a6a49" />
        <path d="M1050 330 h102 l24 78 h-150 z" fill="#efe6d4" />
        <path d="M1026 408 h150 l-8 10 h-134 z" fill="#f8edd8" opacity="0.9" />
        <ellipse cx="1101" cy="430" rx="80" ry="26" fill="#ffe6b8" opacity="0.35" filter="url(#tinyBlur)" />
      </g>

      {/* Luz cálida general y viñeta */}
      <ellipse cx="1050" cy="420" rx="420" ry="420" fill="url(#lampGlow)" opacity="0.5" />
      <rect x="0" y="0" width="1200" height="900" fill="#0a0806" opacity="0.28" />
    </svg>
  )
}
