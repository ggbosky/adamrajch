import { useLang } from '../lang'
import Reveal from './Reveal'
import Button from './Button'

function Step({ i, name, text }) {
  return (
    <Reveal
      delay={(i % 2) * 90}
      className="rounded-[24px] bg-card p-7 transition-colors duration-500 ease-expo hover:bg-raise md:p-8"
    >
      <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-full bg-accent/15 px-3 font-display text-[15px] font-semibold text-accent">
        {String(i + 1).padStart(2, '0')}
      </span>
      <h3 className="mt-6 text-[26px] leading-tight font-semibold tracking-[-0.015em]">{name}</h3>
      <p className="mt-3 text-[16px] leading-relaxed text-soft">{text}</p>
    </Reveal>
  )
}

export default function Process() {
  const { t } = useLang()
  const p = t.process

  return (
    <section id="process" aria-labelledby="process-title" className="bg-bg py-24 md:py-32">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-4 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:px-[60px]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p aria-hidden="true" className="font-display text-[clamp(8rem,17vw,15rem)] leading-[0.8] font-semibold tracking-[-0.045em]">
            {p.big}
          </p>
          <div aria-hidden="true" className="mt-6 flex gap-2">
            {p.steps.map((_, i) => (
              <span key={i} className="h-2 w-8 rounded-full bg-accent" />
            ))}
          </div>
          <h2 id="process-title" className="mt-8 max-w-[12ch] text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1] font-semibold tracking-[-0.025em]">
            <span className="sr-only">{p.big} </span>
            {p.title}
          </h2>
          <p className="mt-5 max-w-[420px] text-[17px] leading-relaxed text-soft">{p.text}</p>
          <Button href="#contact" variant="outline" className="mt-8">
            {t.services.cta}
          </Button>
        </Reveal>

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:pb-20">
          {p.steps.map(([name, text], i) => (
            <li key={name} className="sm:even:translate-y-20">
              <Step i={i} name={name} text={text} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
