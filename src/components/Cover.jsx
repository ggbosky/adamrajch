// Designed placeholder covers for projects without photos.
// Set `image` on a work item in content.js to replace one with a real photo.

function BaCover() {
  return (
    <div className="absolute inset-0 bg-[#ebe8e2] text-[#111]">
      <div className="absolute inset-x-8 top-[19%] hidden sm:flex items-start justify-between font-sans text-[11px] tracking-[0.22em] uppercase opacity-70">
        <span>VIA Design</span>
        <span>Herning</span>
      </div>
      <p className="absolute inset-x-0 top-[30%] text-center font-serif text-[clamp(3.6rem,8vw,6.5rem)] leading-[0.85] italic">
        BA Fashion
      </p>
      <div className="absolute inset-x-8 top-[62%] flex items-center gap-3 md:inset-x-12">
        <span className="h-px flex-1 bg-[#111]/60" />
        <span className="font-sans text-[12px] tracking-[0.32em] uppercase">VIA · 2026</span>
        <span className="h-px flex-1 bg-[#111]/60" />
      </div>
      <div className="absolute inset-x-0 top-[71%] flex justify-center gap-5 opacity-40">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#111]" />
        ))}
      </div>
    </div>
  )
}

function LumaaCover() {
  return (
    <div className="absolute inset-0 bg-[#0a0a0a]">
      <div className="absolute top-[44%] left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
      <svg viewBox="0 0 100 100" className="absolute top-[44%] left-1/2 h-[42%] max-h-40 -translate-x-1/2 -translate-y-1/2 fill-white">
        <path d="M50 4C53 34 66 47 96 50 66 53 53 66 50 96 47 66 34 53 4 50 34 47 47 34 50 4Z" />
      </svg>
      <p className="absolute inset-x-0 top-[70%] text-center font-display text-[13px] font-medium tracking-[0.5em] text-white/55 uppercase">
        Lumaa Solutions
      </p>
    </div>
  )
}

function LvlupCover() {
  const tiles = [
    'bg-white text-[#3b30e6]',
    'bg-[#2a21b8] text-white',
    'bg-[#ffd84d] text-[#1a1a1a]',
    'bg-[#2a21b8] text-white',
    'bg-white text-[#3b30e6]',
    'bg-[#ff6b4a] text-white',
  ]
  const words = ['Post', 'Reel', 'Tips', 'Q&A', 'Story', 'Live']
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#3b30e6]">
      <div className="absolute top-[16%] left-1/2 grid w-[78%] max-w-[400px] -translate-x-1/2 -rotate-6 grid-cols-3 gap-3">
        {tiles.map((c, i) => (
          <div key={i} className={`flex aspect-[4/5] items-end rounded-xl p-3 shadow-lg ${c}`}>
            <span className="font-display text-xl leading-none font-bold tracking-[-0.04em]">{words[i]}</span>
          </div>
        ))}
      </div>
      <p className="absolute top-5 right-6 flex items-center gap-1.5 font-display text-2xl font-bold tracking-[-0.05em] text-white">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#3b30e6]">↗</span>
        lvlup
      </p>
    </div>
  )
}

const covers = { ba: BaCover, lumaa: LumaaCover, lvlup: LvlupCover }

export default function Cover({ kind, image, alt = '' }) {
  if (image) return <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
  const C = covers[kind]
  return C ? <C /> : <div className="absolute inset-0 bg-raise" />
}
