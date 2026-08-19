/**
 * Iconos SVG de trazo, estilo SF Symbols.
 * Todos heredan el color con currentColor y aceptan className.
 */
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
  xmlns: 'http://www.w3.org/2000/svg',
}

export const ChevronLeft = (p) => (
  <svg {...base} {...p}>
    <path d="M14.5 5.5 8 12l6.5 6.5" />
  </svg>
)

export const Expand = (p) => (
  <svg {...base} {...p}>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </svg>
)

export const PlayCircle = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M10.4 9.2 15 12l-4.6 2.8z" fill="currentColor" stroke="none" />
  </svg>
)

export const Archive = (p) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="7.5" width="17" height="11" rx="2.5" />
    <path d="M3.5 11h17M10 9.2h4" />
  </svg>
)

export const Broadcast = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
    <path d="M8.4 8.4a5 5 0 0 0 0 7.2M15.6 8.4a5 5 0 0 1 0 7.2" />
    <path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" opacity="0.65" />
  </svg>
)

export const Bag = (p) => (
  <svg {...base} {...p}>
    <path d="M5.5 8.5h13l-1 10.5h-11z" />
    <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
  </svg>
)

export const Search = (p) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="6" />
    <path d="M15.6 15.6 20 20" />
  </svg>
)

export const SkipBack = (p) => (
  <svg {...base} {...p}>
    <path d="M6 6v12" />
    <path d="M19 6.5 10 12l9 5.5z" fill="currentColor" stroke="none" />
  </svg>
)

export const SkipForward = (p) => (
  <svg {...base} {...p}>
    <path d="M18 6v12" />
    <path d="M5 6.5 14 12l-9 5.5z" fill="currentColor" stroke="none" />
  </svg>
)

export const Play = (p) => (
  <svg {...base} {...p}>
    <path d="M7 5.2 19 12 7 18.8z" fill="currentColor" stroke="none" />
  </svg>
)

export const Pause = (p) => (
  <svg {...base} {...p}>
    <rect x="7" y="5.2" width="3.6" height="13.6" rx="1.2" fill="currentColor" stroke="none" />
    <rect x="13.4" y="5.2" width="3.6" height="13.6" rx="1.2" fill="currentColor" stroke="none" />
  </svg>
)

export const Volume = (p) => (
  <svg {...base} {...p}>
    <path d="M4.5 9.5h3L12 6v12l-4.5-3.5h-3z" fill="currentColor" stroke="none" />
    <path d="M15.4 9.6a3.6 3.6 0 0 1 0 4.8M18 7.4a7 7 0 0 1 0 9.2" />
  </svg>
)

export const VolumeMuted = (p) => (
  <svg {...base} {...p}>
    <path d="M4.5 9.5h3L12 6v12l-4.5-3.5h-3z" fill="currentColor" stroke="none" />
    <path d="m15.5 10 4 4M19.5 10l-4 4" />
  </svg>
)

export const Captions = (p) => (
  <svg {...base} {...p}>
    <rect x="3.2" y="6.5" width="17.6" height="11" rx="2.6" />
    <path d="M9.4 11.2a1.9 1.9 0 1 0 0 2.6M15.6 11.2a1.9 1.9 0 1 0 0 2.6" />
  </svg>
)
