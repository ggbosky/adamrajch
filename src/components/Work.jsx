import { useLang } from '../lang'
import Reveal from './Reveal'
import Cover from './Cover'
import Button from './Button'

function Card({ item, delay }) {
  return (
    <Reveal as="article" delay={delay} className="group flex flex-col overflow-hidden rounded-[28px] bg-card">
      <div className="relative isolate h-[300px] overflow-hidden sm:h-[340px]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.04]">
          <Cover kind={item.cover} image={item.image} alt={item.org} />
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-card to-transparent" />
        <span className="absolute top-5 left-5 rounded-full bg-bg/80 px-3.5 py-2 text-[13px] font-medium text-fg tabular-nums backdrop-blur-sm">
          {item.period}
        </span>
      </div>

      <div className="flex-1 px-6 pt-2 pb-7 md:px-8 md:pb-8">
        <p className="flex flex-wrap items-center gap-2 text-[15px] text-soft">
          <span className="font-semibold text-fg">{item.org}</span>
          <span>{item.context}</span>
          {item.tag && <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[13px] text-accent">{item.tag}</span>}
        </p>
        <h3 className="mt-2 text-[clamp(1.75rem,2.8vw,2.375rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">
          {item.role}
        </h3>
        <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-soft">{item.description}</p>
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
          <h2 id="work-title" className="text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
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
            className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-band p-6 md:min-h-[600px] md:p-8"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-6 font-display text-[16rem] leading-none font-bold tracking-[-0.08em] text-white/[0.03]"
            >
              04
            </span>
            <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full border border-white/20 text-2xl text-accent">
              +
            </span>
            <div>
              <h3 className="max-w-[14ch] text-[clamp(2rem,3.4vw,3rem)] leading-[1] font-semibold tracking-[-0.04em]">{w.next.title}</h3>
              <p className="mt-4 max-w-[42ch] text-[16px] leading-relaxed text-soft">{w.next.text}</p>
              <Button href="#contact" arrow className="mt-8">
                {w.next.cta}
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal as="p" className="mx-auto mt-10 max-w-[760px] text-center text-[15px] leading-relaxed text-dim">
          {w.also}
        </Reveal>
      </div>
    </section>
  )
}
