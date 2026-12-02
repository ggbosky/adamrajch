import { useLang } from '../lang'
import Reveal from './Reveal'
import Button from './Button'
import { LumaaMark, LvlupMark, PuffinsLogo } from './Logos'
import baLogo from '../assets/ba-fashion.png'

// Each project is shown on its company's own colour with its real logo.
const brands = {
  ba: {
    panel: 'bg-[#efede8]',
    tile: 'bg-[#efede8]',
    mark: (cls) => <img src={baLogo} alt="BA Fashion VIA 2026" className={cls} />,
    big: 'w-[62%] max-w-[360px]',
    small: 'w-[86%]',
  },
  lumaa: {
    panel: 'bg-[#111114]',
    tile: 'bg-[#111114]',
    mark: (cls) => <LumaaMark className={`text-white ${cls}`} title="Lumaa Solutions" />,
    big: 'h-64 w-64',
    small: 'h-11 w-11',
  },
  lvlup: {
    panel: 'bg-[#3327dd]',
    tile: 'bg-[#3327dd]',
    mark: (cls) => <LvlupMark className={`text-white ${cls}`} title="lvlup" />,
    big: 'h-52 w-52',
    small: 'h-11 w-11',
  },
}

function Card({ item, delay }) {
  const b = brands[item.cover]
  return (
    <Reveal as="article" delay={delay} className="group flex flex-col overflow-hidden rounded-[28px] bg-card">
      <div className={`relative grid h-[240px] place-items-center overflow-hidden sm:h-[300px] ${b.panel}`}>
        {item.image ? (
          <img src={item.image} alt={item.org} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="grid w-full place-items-center transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.05]">
            {b.mark(b.big)}
          </div>
        )}
        <span className="absolute top-5 left-5 rounded-full bg-bg/80 px-3.5 py-2 backdrop-blur-sm text-[13px] font-medium text-fg tabular-nums">
          {item.period}
        </span>
      </div>

      <div className="flex-1 p-6 md:p-8">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className={`grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl ${b.tile}`}>
            {b.mark(b.small)}
          </span>
          <p className="min-w-0 text-[15px] leading-snug">
            <span className="block font-semibold">{item.org}</span>
            <span className="block text-soft">
              {item.context}
              {item.tag && <span className="ml-2 rounded-full bg-accent/15 px-2.5 py-0.5 text-[13px] text-accent">{item.tag}</span>}
            </span>
          </p>
        </div>
        <h3 className="mt-5 text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-balance">
          {item.role}
        </h3>
        <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-soft">{item.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {item.methods.map((m) => (
            <li key={m} className="rounded-full border border-white/20 px-3.5 py-1.5 text-[13px]">
              {m}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

export default function Work() {
  const { t } = useLang()
  const w = t.work

  return (
    <section id="work" aria-labelledby="work-title" className="bg-bg pb-24 md:pb-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <Reveal className="mx-auto max-w-[820px] text-center">
          <h2 id="work-title" className="text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1] font-semibold tracking-[-0.025em] text-balance">
            {w.title}
          </h2>
          <p className="mt-4 text-[18px] text-soft">{w.text}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {w.items.map((item, i) => (
            <Card key={item.id} item={item} delay={(i % 2) * 100} />
          ))}

          <Reveal
            delay={100}
            className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-band p-6 md:p-8"
          >
            <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full border border-white/20 text-2xl text-accent">
              +
            </span>
            <div>
              <h3 className="max-w-[14ch] text-[clamp(2rem,3.4vw,3rem)] leading-[1] font-semibold tracking-[-0.025em]">{w.next.title}</h3>
              <p className="mt-4 max-w-[42ch] text-[16px] leading-relaxed text-soft">{w.next.text}</p>
              <Button href="#contact" arrow className="mt-8">
                {w.next.cta}
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-10 flex max-w-[820px] items-center gap-4 rounded-[24px] border border-line p-4 md:p-5">
          <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white">
            <PuffinsLogo className="h-10 w-10" />
          </span>
          <p className="text-[15px] leading-relaxed text-soft">{w.also}</p>
        </Reveal>
      </div>
    </section>
  )
}
