import { profile, sections } from '../content'
import { useLang } from '../lang'
import { useClock } from '../hooks/useClock'

export default function TopBar({ active }) {
  const { t, lang, setLang } = useLang()
  const time = useClock(profile.timeZone)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="grid h-12 grid-cols-[1fr_auto] items-center font-mono text-[11px] tracking-[0.06em] uppercase md:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="flex h-full items-center gap-3 px-4 md:px-8">
          <span aria-hidden="true" className="h-2.5 w-2.5 bg-accent" />
          <span>Adam Rajch</span>
          <span className="hidden text-mute sm:inline">©2026</span>
        </a>

        <nav aria-label="Primary" className="hidden h-full md:block">
          <ul className="flex h-full">
            {sections.map((id, i) => (
              <li key={id} className="h-full border-l border-line last:border-r">
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`flex h-full items-center gap-2 px-5 transition-colors duration-300 ease-expo hover:bg-ink hover:text-paper ${
                    active === id ? 'bg-ink text-paper' : ''
                  }`}
                >
                  <span className="opacity-50">0{i + 1}</span>
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex h-full items-center justify-end">
          <span className="hidden h-full items-center gap-2 px-5 text-mute tabular-nums lg:flex" aria-label="Local time in Herning">
            {t.clockLabel} <span className="text-ink">{time}</span>
          </span>
          <div role="group" aria-label="Language" className="flex h-full border-l border-line">
            {['en', 'cs'].map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`h-full w-12 cursor-pointer uppercase transition-colors duration-300 ease-expo ${
                  lang === l ? 'bg-ink text-paper' : 'text-mute hover:text-ink'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
