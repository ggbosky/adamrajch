import { useLang } from '../lang'
import Reveal from './Reveal'

export default function Stats() {
  const { t } = useLang()
  return (
    <section aria-label="Key facts" className="bg-bg">
      <ul className="mx-auto grid max-w-[1100px] grid-cols-1 px-4 py-16 sm:grid-cols-3 sm:px-8 md:py-24">
        {t.stats.map((s, i) => (
          <Reveal
            as="li"
            key={s.big}
            delay={i * 90}
            className="flex flex-col items-center border-line py-6 text-center sm:border-l sm:py-2 sm:first:border-l-0 [&+li]:border-t sm:[&+li]:border-t-0"
          >
            <span className="flex items-baseline gap-2 font-display">
              {s.pin && (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 translate-y-1 self-center fill-accent">
                  <path d="M12 2a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8Z" />
                </svg>
              )}
              {s.pre && <span className="text-2xl font-medium text-dim">{s.pre}</span>}
              <span className="text-[clamp(2.75rem,5vw,3.75rem)] leading-none font-semibold tracking-[-0.045em]">{s.big}</span>
            </span>
            <span className="mt-3 text-[15px] text-soft">{s.label}</span>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
