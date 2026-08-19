import { SkipBack, SkipForward, Play, Pause, Volume, VolumeMuted, Captions } from './Icons'

function Btn({ label, onClick, active, children }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={[
        'grid h-14 w-14 place-items-center rounded-full text-white/85 transition',
        'hover:bg-white/12 hover:text-white active:scale-95',
        active ? 'bg-white/20 text-white' : '',
      ].join(' ')}
    >
      {children}
    </button>
  )
}

export default function ControlBar({
  playing,
  onTogglePlay,
  onPrev,
  onNext,
  muted,
  onToggleMute,
  captions,
  onToggleCaptions,
  quality,
  onCycleQuality,
}) {
  return (
    <div
      className="glass animate-floatIn flex items-center gap-2 rounded-[2rem] px-5 py-3 shadow-dock"
      style={{ animationDelay: '260ms' }}
    >
      <Btn label="Anterior" onClick={onPrev}>
        <SkipBack className="h-7 w-7" />
      </Btn>

      <Btn label={playing ? 'Pausar' : 'Reproducir'} onClick={onTogglePlay}>
        {playing ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
      </Btn>

      <Btn label="Siguiente" onClick={onNext}>
        <SkipForward className="h-7 w-7" />
      </Btn>

      <span className="mx-2 h-8 w-px bg-white/20" aria-hidden="true" />

      <Btn label={muted ? 'Activar sonido' : 'Silenciar'} onClick={onToggleMute} active={muted}>
        {muted ? <VolumeMuted className="h-7 w-7" /> : <Volume className="h-7 w-7" />}
      </Btn>

      <Btn label="Subtítulos" onClick={onToggleCaptions} active={captions}>
        <Captions className="h-7 w-7" />
      </Btn>

      <button
        type="button"
        onClick={onCycleQuality}
        aria-label={`Calidad: ${quality}. Cambiar`}
        className="ml-1 rounded-full px-4 py-3 text-base font-medium tracking-wide text-white/90 transition hover:bg-white/12 hover:text-white active:scale-95"
      >
        {quality}
      </button>
    </div>
  )
}
