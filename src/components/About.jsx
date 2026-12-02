import portrait from '../assets/adam.jpg'
import { useLang } from '../lang'
import Reveal from './Reveal'

export default function About() {
  const { t } = useLang()
  const a = t.about

  return (
    <section id="about" aria-labelledby="about-title" className="bg-band py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <h2 id="about-title" className="max-w-[12ch] text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1] font-semibold tracking-[-0.04em]">
              {a.title}
            </h2>
            <p className="mt-6 text-[clamp(1.15rem,1.6vw,1.35rem)] leading-normal">{a.lead}</p>
            {a.body.map((p) => (
              <p key={p} className="mt-4 text-[16px] leading-relaxed text-soft">
                {p}
              </p>
            ))}
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8">
              {a.stats.map(([big, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-[clamp(3.5rem,6vw,5rem)] leading-none font-semibold tracking-[-0.05em]">{big}</dd>
                  <dd className="mt-3 text-[15px] text-soft">{label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <figure className="mx-auto w-full max-w-[440px] lg:mr-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#f4f4f2]">
                <img src={portrait} alt="Adam Rajch" className="h-full w-full object-cover object-top" loading="lazy" />
              </div>
              <figcaption className="mt-3 flex items-center gap-2 text-[14px] text-soft">
                <span aria-hidden="true" className="h-2 w-2 bg-accent" />
                {a.portraitCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <h3 className="text-[15px] font-semibold text-soft">{a.credTitle}</h3>
          <ul className="mt-4 grid grid-cols-1 gap-x-16 md:grid-cols-2">
            {a.creds.map(([years, name, sub]) => (
              <li key={name} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b border-line py-5">
                <span className="pt-0.5 text-[14px] text-dim tabular-nums">{years}</span>
                <span>
                  <span className="block text-[17px] font-medium">{name}</span>
                  <span className="mt-1 block text-[14px] text-dim">{sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
