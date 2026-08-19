import { useEffect, useState } from 'react'
import RoomScene from './components/RoomScene'
import SideDock from './components/SideDock'
import PlayerPanel from './components/PlayerPanel'
import ControlBar from './components/ControlBar'

const QUALITIES = ['480p', '720p', '1080p', '4K']

export default function App() {
  const [section, setSection] = useState('ver')
  const [playing, setPlaying] = useState(true)
  const [progress, setProgress] = useState(72)
  const [muted, setMuted] = useState(false)
  const [captions, setCaptions] = useState(true)
  const [quality, setQuality] = useState('1080p')

  // Avance simulado de la reproducción
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.15))
    }, 300)
    return () => clearInterval(id)
  }, [playing])

  // Atajos de teclado
  useEffect(() => {
    const onKey = (e) => {
      if (e.target instanceof HTMLInputElement) return
      if (e.code === 'Space') {
        e.preventDefault()
        setPlaying((v) => !v)
      }
      if (e.key === 'ArrowRight') setProgress((p) => Math.min(100, p + 2))
      if (e.key === 'ArrowLeft') setProgress((p) => Math.max(0, p - 2))
      if (e.key.toLowerCase() === 'm') setMuted((v) => !v)
      if (e.key.toLowerCase() === 'c') setCaptions((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const cycleQuality = () =>
    setQuality((q) => QUALITIES[(QUALITIES.indexOf(q) + 1) % QUALITIES.length])

  return (
    <main className="relative min-h-full w-full overflow-hidden">
      {/* Entorno */}
      <RoomScene />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45" />

      {/* Capa espacial */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-5 px-4 py-10 sm:px-8">
        <div className="flex w-full max-w-[1000px] items-center gap-4 sm:gap-6">
          <div className="hidden sm:block sm:mt-24">
            <SideDock active={section} onSelect={setSection} />
          </div>

          <PlayerPanel
            title="Avengers: Endgame"
            caption="Avengers, Assemble!"
            showCaption={captions}
            progress={progress}
            onSeek={setProgress}
            onBack={() => setSection('biblioteca')}
            onExpand={() => document.documentElement.requestFullscreen?.()}
          />
        </div>

        <ControlBar
          playing={playing}
          onTogglePlay={() => setPlaying((v) => !v)}
          onPrev={() => setProgress(0)}
          onNext={() => setProgress(100)}
          muted={muted}
          onToggleMute={() => setMuted((v) => !v)}
          captions={captions}
          onToggleCaptions={() => setCaptions((v) => !v)}
          quality={quality}
          onCycleQuality={cycleQuality}
        />

        {/* Dock en horizontal para pantallas pequeñas */}
        <div className="sm:hidden">
          <SideDock active={section} onSelect={setSection} orientation="horizontal" />
        </div>
      </div>
    </main>
  )
}
