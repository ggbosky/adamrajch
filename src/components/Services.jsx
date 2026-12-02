import { useRef, useState } from 'react'
import { useLang } from '../lang'
import Reveal from './Reveal'
import Button from './Button'
import Arrow from './Arrow'

export default function Services() {
  const { t } = useLang()
  const s = t.services
  const [tab, setTab] = useState(s.groups[0].id)
  const tabs = useRef([])
  const current = s.groups.find((g) => g.id === tab) ?? s.groups[0]

  const onKey = (e, i) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + s.groups.length) % s.groups.length
    setTab(s.groups[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <section id="services" aria-labelledby="services-title" className="bg-band py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <Reveal className="max-w-[640px]">
          <h2 id="services-title" className="text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
            {s.title}
          </h2>
          <p className="mt-5 text-[18px] leading-relaxed text-soft">{s.text}</p>
        </Reveal>

        <Reveal delay={80} className="-mx-4 mt-12 overflow-x-auto px-4 sm:mx-0 sm:px-0 no-bar">
          <div role="tablist" aria-label={s.title} className="flex w-max gap-2">
            {s.groups.map((g, i) => (
              <button
                key={g.id}
                ref={(el) => (tabs.current[i] = el)}
                id={`tab-${g.id}`}
                type="button"
                role="tab"
                aria-selected={tab === g.id}
                aria-controls="services-panel"
                tabIndex={tab === g.id ? 0 : -1}
                onClick={() => setTab(g.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={`cursor-pointer rounded-[4px] px-5 py-3 text-[15px] font-medium whitespace-nowrap transition-colors duration-300 ${
                  tab === g.id ? 'bg-accent text-bg' : 'bg-card text-fg hover:bg-raise'
                }`}
              >
                {g.tab}
              </button>
            ))}
          </div>
        </Reveal>

        <div id="services-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`} className="mt-10">
          <ul key={current.id} className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
            {current.items.map(([name, desc], i) => (
              <li
                key={name}
                className="rise flex items-start justify-between gap-6 border-b border-line py-5"
                style={{ '--delay': `${i * 60}ms` }}
              >
                <div>
                  <h3 className="font-sans text-[18px] font-medium">{name}</h3>
                  <p className="mt-1 text-[15px] text-dim">{desc}</p>
                </div>
                <a
                  href="#contact"
                  className="group mt-0.5 inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold text-soft transition-colors hover:text-accent"
                >
                  {s.ask}
                  <Arrow className="transition-transform duration-500 ease-expo group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Button href="#contact" arrow className="mt-12">
          {s.cta}
        </Button>
      </div>
    </section>
  )
}
