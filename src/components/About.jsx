import { profile } from '../content'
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
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-card">
                {profile.portrait ? (
                  <img src={profile.portrait} alt="Adam Rajch" className="h-full w-full object-cover" loading="lazy" />
                ) : (
                  <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#2a302a,#121412_70%)]">
                    <span className="absolute inset-0 grid place-items-center font-display text-[clamp(9rem,22vw,18rem)] leading-none font-bold tracking-[-0.08em] text-white/[0.07]">
                      AR
                    </span>
                    <span className="absolute top-1/2 left-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-accent font-display text-3xl font-bold tracking-[-0.04em] text-accent">
                      AR
                    </span>
                  </div>
                )}
                <span className="absolute bottom-5 left-5 rounded-full bg-bg/80 px-4 py-2 text-[14px] backdrop-blur-sm">
                  {a.portraitCaption}
                </span>
              </div>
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
