import { useLang } from '../lang'
import SectionHead from './SectionHead'
import Reveal from './Reveal'

const GRID = 'grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 md:grid-cols-[7.5rem_minmax(0,1.3fr)_minmax(0,1fr)] md:gap-x-6'

function Group({ label, rows }) {
  return (
    <div>
      <div className="border-b border-line px-4 pt-10 pb-3 font-mono text-[11px] tracking-[0.08em] text-mute uppercase md:px-8">
        {label}
      </div>
      <ul>
        {rows.map((r, i) => (
          <Reveal
            as="li"
            key={r.title}
            delay={i * 70}
            className={`${GRID} border-b border-line px-4 py-5 transition-colors duration-300 ease-expo hover:bg-ink hover:text-paper md:px-8 [&:hover_.sub]:text-paper/60`}
          >
            <span className="pt-1 font-mono text-[12px] tabular-nums">{r.years}</span>
            <span className="min-w-0">
              <span className="block text-xl leading-tight font-medium tracking-[-0.03em]">{r.title}</span>
              <span className="sub mt-1 block text-[15px] text-mute transition-colors duration-300">{r.sub}</span>
              <span className="sub mt-1 block font-mono text-[11px] text-mute uppercase md:hidden">
                {[r.org, r.place].filter(Boolean).join(' · ')}
              </span>
            </span>
            <span className="hidden pt-1 md:block">
              <span className="block text-[15px]">{r.org}</span>
              {r.place && <span className="sub mt-1 block font-mono text-[11px] text-mute uppercase">{r.place}</span>}
            </span>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

export default function Credentials() {
  const { t } = useLang()
  const c = t.credentials

  return (
    <section id="credentials" aria-labelledby="credentials-title">
      <SectionHead index="03" title={<span id="credentials-title">{c.title}</span>} />
      <Group label={c.education} rows={c.edu} />
      <Group label={c.certificates} rows={c.certs} />

      <div className="border-b border-line px-4 pt-10 pb-3 font-mono text-[11px] tracking-[0.08em] text-mute uppercase md:px-8">
        {c.languages}
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2">
        {c.langs.map(([name, level]) => (
          <Reveal as="li" key={name} className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-5 sm:odd:border-r md:px-8">
            <span className="text-xl font-medium tracking-[-0.03em]">{name}</span>
            <span className="font-mono text-[11px] text-mute uppercase">{level}</span>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
