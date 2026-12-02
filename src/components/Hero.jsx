import { profile } from '../content'
import { useLang } from '../lang'
import Magnetic from './Magnetic'
import Reveal from './Reveal'
import Arrow from './Arrow'

function Cell({ label, children, className = '', delay = 0 }) {
  return (
    <Reveal delay={delay} className={`border-line p-4 md:p-6 ${className}`}>
      <dt className="mb-3 font-mono text-[11px] tracking-[0.08em] text-mute uppercase">{label}</dt>
      <dd className="text-[15px] leading-snug md:text-base">{children}</dd>
    </Reveal>
  )
}

export default function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <section id="top" aria-labelledby="hero-name" className="border-b border-line">
      <div className="px-4 pt-8 md:px-8 md:pt-12">
        <div className="flex justify-between font-mono text-[11px] tracking-[0.08em] text-mute uppercase">
          <span>{h.kicker} — 2026</span>
          <span className="hidden sm:inline">{h.role}</span>
          <span>Vol. 01</span>
        </div>

        <h1
          id="hero-name"
          className="mt-6 font-display text-[clamp(5rem,27vw,10rem)] font-semibold leading-[0.8] tracking-[-0.06em] md:mt-10 md:text-[clamp(6rem,16.6vw,19.5rem)]"
        >
          <span className="mask">
            <span style={{ '--delay': '80ms' }}>Adam</span>
          </span>
          <br className="md:hidden" />
          <span className="hidden md:inline"> </span>
          <span className="mask">
            <span style={{ '--delay': '200ms' }}>
              Rajch<span className="text-accent">.</span>
            </span>
          </span>
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 border-t border-line md:mt-14 lg:grid-cols-12">
        <Reveal
          as="p"
          delay={300}
          className="border-b border-line p-4 text-[clamp(1.35rem,2.4vw,2.1rem)] leading-[1.15] font-medium tracking-[-0.025em] text-balance md:p-6 lg:col-span-7 lg:border-r lg:border-b-0 lg:pr-12"
        >
          {h.statement}
        </Reveal>

        <dl className="grid grid-cols-2 lg:col-span-5">
          <Cell label={h.labels.role} delay={380} className="border-r border-b">
            {h.role}
          </Cell>
          <Cell label={h.labels.status} delay={440} className="border-b">
            <span className="flex items-start gap-2">
              <span aria-hidden="true" className="blink mt-[0.4em] h-2 w-2 shrink-0 bg-accent" />
              {h.status}
            </span>
          </Cell>
          <Cell label={h.labels.based} delay={500} className="border-r">
            {h.based}
            <span className="mt-1 block font-mono text-[11px] text-mute">{profile.coords}</span>
          </Cell>
          <Reveal delay={560} className="flex items-center justify-center p-4 md:p-6">
            <Magnetic>
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-3 overflow-hidden bg-ink px-4 py-4 whitespace-nowrap sm:px-5 font-mono text-[12px] tracking-[0.06em] text-paper uppercase md:px-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-expo group-hover:scale-x-100"
                />
                <span className="relative">{h.cta}</span>
                <Arrow className="relative transition-transform duration-500 ease-expo group-hover:translate-x-1" />
              </a>
            </Magnetic>
          </Reveal>
        </dl>
      </div>
    </section>
  )
}
