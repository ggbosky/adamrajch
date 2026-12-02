import { useLang } from '../lang'
import SectionHead from './SectionHead'
import Reveal from './Reveal'

export default function Approach() {
  const { t } = useLang()
  const a = t.approach

  return (
    <section id="approach" aria-labelledby="approach-title">
      <SectionHead index="02" title={<span id="approach-title">{a.title}</span>} meta={`(${String(a.groups.length).padStart(2, '0')})`} />

      <div className="border-b border-line px-4 py-8 md:px-8 md:py-10">
        <Reveal
          as="p"
          className="max-w-[34ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.2] font-medium tracking-[-0.025em] text-balance"
        >
          {a.intro}
        </Reveal>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-2">
        {a.groups.map((g, i) => (
          <Reveal
            as="li"
            key={g.title}
            delay={(i % 2) * 90}
            className="group border-b border-line px-4 py-8 md:px-8 md:py-10 md:odd:border-r"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[11px] text-mute transition-colors duration-300 ease-expo group-hover:text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                aria-hidden="true"
                className="h-2 w-2 origin-center scale-0 bg-accent transition-transform duration-500 ease-expo group-hover:scale-100"
              />
            </div>
            <h3 className="mt-6 text-[clamp(1.6rem,2.6vw,2.25rem)] leading-none font-medium tracking-[-0.04em]">{g.title}</h3>
            <p className="mt-3 max-w-[38ch] text-[15px] leading-snug text-mute">{g.line}</p>
            <ul className="mt-6 border-t border-line">
              {g.items.map((it) => (
                <li
                  key={it}
                  className="flex items-center gap-3 border-b border-line py-2 font-mono text-[12px] uppercase transition-[padding] duration-500 ease-expo hover:pl-2"
                >
                  <span aria-hidden="true" className="text-mute">—</span>
                  {it}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>

      <div className="border-b border-line px-4 pt-12 pb-4 md:px-8">
        <Reveal as="h3" className="font-mono text-[11px] tracking-[0.08em] text-mute uppercase">
          {a.processTitle}
        </Reveal>
      </div>
      <ol className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {a.process.map(([name, line], i) => (
          <Reveal
            as="li"
            key={name}
            delay={i * 80}
            className="border-b border-line px-4 py-6 sm:odd:border-r md:px-8 xl:border-r xl:px-6 xl:last:border-r-0 xl:first:pl-8"
          >
            <span className="font-mono text-[11px] text-accent">→ {String(i + 1).padStart(2, '0')}</span>
            <h4 className="mt-4 text-xl font-medium tracking-[-0.03em]">{name}</h4>
            <p className="mt-2 text-[15px] leading-snug text-mute">{line}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
