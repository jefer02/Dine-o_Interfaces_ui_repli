import { PlayCircle, Archive, Broadcast, Bag, Search } from './Icons'

const items = [
  { id: 'ver', label: 'Ver ahora', Icon: PlayCircle },
  { id: 'biblioteca', label: 'Biblioteca', Icon: Archive },
  { id: 'envivo', label: 'En vivo', Icon: Broadcast },
  { id: 'tienda', label: 'Tienda', Icon: Bag },
  { id: 'buscar', label: 'Buscar', Icon: Search },
]

export default function SideDock({ active, onSelect, orientation = 'vertical' }) {
  const vertical = orientation === 'vertical'
  return (
    <nav
      aria-label="Secciones"
      className={[
        'glass animate-floatIn relative z-20 flex items-center gap-2 rounded-[2rem] p-3 shadow-dock',
        vertical ? 'flex-col' : 'flex-row',
      ].join(' ')}
      style={{ animationDelay: '120ms' }}
    >
      {items.map(({ id, label, Icon }) => {
        const isActive = active === id
        return (
          <button
            key={id}
            type="button"
            title={label}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelect(id)}
            className={[
              'group relative grid h-16 w-16 place-items-center rounded-full transition',
              'text-white/70 hover:text-white hover:bg-white/10 active:scale-95',
              isActive ? 'bg-white/20 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.18)_inset]' : '',
            ].join(' ')}
          >
            <Icon className="h-7 w-7" />
            {vertical && (
              <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-full bg-black/60 px-3 py-1 text-xs text-white/90 opacity-0 backdrop-blur transition group-hover:opacity-100 lg:block">
                {label}
              </span>
            )}
          </button>
        )
      })}
    </nav>
  )
}
