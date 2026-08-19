import { ChevronLeft, Expand } from './Icons'
import VideoFrame from './VideoFrame'

export default function PlayerPanel({
  title,
  caption,
  showCaption,
  progress,
  onSeek,
  onBack,
  onExpand,
}) {
  return (
    <section
      className="glass animate-floatIn w-full overflow-hidden rounded-[26px] shadow-panel"
      aria-label="Reproductor"
    >
      {/* Cabecera */}
      <header className="grid grid-cols-[44px_1fr_44px] items-center gap-2 px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver"
          className="grid h-8 w-8 place-items-center rounded-full bg-white/12 text-white/85 transition hover:bg-white/22 hover:text-white active:scale-95"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <h1 className="truncate text-center text-[15px] font-semibold tracking-wide text-white sm:text-base">
          {title}
        </h1>

        <button
          type="button"
          onClick={onExpand}
          aria-label="Pantalla completa"
          className="ml-auto grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/85 transition hover:bg-white/22 hover:text-white active:scale-95"
        >
          <Expand className="h-4 w-4" />
        </button>
      </header>

      {/* Área de video */}
      <div className="relative mx-3 mb-3 overflow-hidden rounded-[18px] bg-black/40">
        <div className="relative aspect-video w-[94%] mx-auto">
          <VideoFrame />
        </div>

        {/* Subtítulo */}
        {showCaption && (
          <p className="pointer-events-none absolute inset-x-0 bottom-[62px] px-6 text-center text-[15px] font-semibold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] sm:text-lg">
            {caption}
          </p>
        )}

        {/* Barra de progreso */}
        <div className="absolute inset-x-0 bottom-0 px-6 pb-5 pt-10 bg-gradient-to-t from-black/45 to-transparent">
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onChange={(e) => onSeek(Number(e.target.value))}
            aria-label="Avance de reproducción"
            className="scrub"
            style={{ '--p': `${progress}%` }}
          />
        </div>
      </div>
    </section>
  )
}
