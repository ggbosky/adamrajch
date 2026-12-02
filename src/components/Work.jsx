import { useState } from 'react'
import { useLang } from '../lang'
import SectionHead from './SectionHead'
import Reveal from './Reveal'

const ROW_GRID =
  'grid grid-cols-[3.25rem_minmax(0,1fr)_1.5rem] gap-x-4 md:grid-cols-[4.5rem_minmax(0,1fr)_2rem] xl:grid-cols-[4.5rem_minmax(0,1.25fr)_minmax(0,0.9fr)_minmax(0,1fr)_2rem] xl:gap-x-6'

function Toggle({ open }) {
  return (
    <span aria-hidden="true" className="relative mt-1.5 block h-3.5 w-3.5 justify-self-end">
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
      <span
        className={`absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-current transition-transform duration-500 ease-expo ${
          open ? 'scale-y-0' : 'scale-y-100'
        }`}
      />
    </span>
  )
}

function Row({ item, index, open, onToggle, t }) {
  const panelId = `work-panel-${item.id}`
  const btnId = `work-btn-${item.id}`
  const sub = open ? 'text-paper/60' : 'text-mute group-hover:text-paper/60'

  return (
    <Reveal as="li" delay={index * 70} className="border-b border-line">
      <h3>
        <button
          id={btnId}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group relative block w-full cursor-pointer text-left"
        >
          <span
            aria-hidden="true"
            className={`absolute inset-0 origin-bottom bg-ink transition-transform duration-500 ease-expo ${
              open ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'
            }`}
          />
          <span
            className={`relative ${ROW_GRID} items-start px-4 py-5 transition-colors duration-300 ease-expo md:px-8 md:py-7 ${
              open ? 'text-paper' : 'group-hover:text-paper'
            }`}
          >
            <span className="pt-1.5 font-mono text-[12px] tabular-nums">{item.year}</span>

            <span className="min-w-0">
              <span className="block text-[clamp(1.3rem,2.1vw,1.85rem)] leading-[1.05] font-medium tracking-[-0.035em]">
                {item.role}
                {item.tag && (
                  <span className="ml-2 inline-block translate-y-[-0.2em] border border-current px-1.5 py-0.5 align-middle font-mono text-[10px] font-normal tracking-[0.06em] uppercase">
                    {item.tag}
                  </span>
                )}
              </span>
              {/* company + outcome collapse into this cell below xl */}
              <span className="mt-2 block text-[15px] xl:hidden">
                {item.org} <span className={`font-mono text-[11px] uppercase ${sub}`}>· {item.context}</span>
              </span>
              <span className={`mt-2 block text-[15px] leading-snug xl:hidden ${sub}`}>{item.outcome}</span>
            </span>

            <span className="hidden min-w-0 pt-1 xl:block">
              <span className="block text-[15px]">{item.org}</span>
              <span className={`mt-1 block font-mono text-[11px] uppercase ${sub}`}>{item.context}</span>
            </span>

            <span className={`hidden pt-1 text-[15px] leading-snug xl:block ${sub}`}>{item.outcome}</span>

            <Toggle open={open} />
            <span className="sr-only">{open ? t.close : t.open}</span>
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-700 ease-expo ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <div
            className={`${ROW_GRID} border-t border-line px-4 py-6 transition-opacity duration-700 ease-expo md:px-8 md:py-8 ${
              open ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span aria-hidden="true" className="font-mono text-[12px] text-accent">
              ↳
            </span>
            <div className="min-w-0 xl:col-span-2">
              <p className="max-w-[52ch] text-[17px] leading-relaxed">{item.description}</p>
            </div>
            <div className="col-start-2 mt-6 min-w-0 xl:col-span-2 xl:col-start-auto xl:mt-0">
              <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-1">
                <div>
                  <dt className="mb-2 font-mono text-[11px] tracking-[0.08em] text-mute uppercase">{t.period}</dt>
                  <dd className="font-mono text-[12px] tabular-nums">{item.period}</dd>
                </div>
                <div>
                  <dt className="mb-2 font-mono text-[11px] tracking-[0.08em] text-mute uppercase">{t.methods}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-1.5">
                      {item.methods.map((m) => (
                        <li key={m} className="border border-ink/25 px-2 py-1 font-mono text-[11px] uppercase">
                          {m}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Work() {
  const { t } = useLang()
  const w = t.work
  const [open, setOpen] = useState(w.items[0].id)

  return (
    <section id="work" aria-labelledby="work-title">
      <SectionHead index="01" title={<span id="work-title">{w.title}</span>} meta={`(${String(w.items.length).padStart(2, '0')})`} />

      <div
        aria-hidden="true"
        className={`${ROW_GRID} hidden border-b border-line px-4 py-3 font-mono text-[11px] tracking-[0.08em] text-mute uppercase md:grid md:px-8`}
      >
        <span>{w.cols[0]}</span>
        <span>
          {w.cols[1]}
          <span className="xl:hidden"> / {w.cols[2]}</span>
        </span>
        <span className="hidden xl:block">{w.cols[2]}</span>
        <span className="hidden xl:block">{w.cols[3]}</span>
        <span />
      </div>

      <ul>
        {w.items.map((item, i) => (
          <Row
            key={item.id}
            item={item}
            index={i}
            t={w}
            open={open === item.id}
            onToggle={() => setOpen((cur) => (cur === item.id ? null : item.id))}
          />
        ))}
      </ul>

      <Reveal className={`${ROW_GRID} px-4 py-6 md:px-8`}>
        <span className="font-mono text-[11px] tracking-[0.08em] text-mute uppercase">{w.also}</span>
        <p className="max-w-[60ch] text-[15px] leading-relaxed text-mute xl:col-span-3">{w.alsoText}</p>
      </Reveal>
    </section>
  )
}
