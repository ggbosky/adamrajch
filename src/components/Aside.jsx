import { profile, sections } from '../content'
import { useLang } from '../lang'
import Arrow from './Arrow'

export default function Aside({ active }) {
  const { t } = useLang()
  const a = t.aside

  return (
    <aside className="border-b border-line lg:w-[300px] lg:shrink-0 lg:border-r lg:border-b-0 xl:w-[340px]">
      <div className="flex flex-col gap-10 p-4 md:p-8 lg:sticky lg:top-12 lg:h-[calc(100svh-3rem)] lg:justify-between">
        <div className="hidden lg:block">
          <p className="mb-4 font-mono text-[11px] tracking-[0.08em] text-mute uppercase">{a.index}</p>
          <ol className="border-t border-line">
            {sections.map((id, i) => {
              const on = active === id
              return (
                <li key={id} className="border-b border-line">
                  <a
                    href={`#${id}`}
                    aria-current={on ? 'location' : undefined}
                    className={`group flex items-center gap-3 py-2.5 text-lg tracking-[-0.02em] transition-colors duration-300 ease-expo ${
                      on ? 'text-ink' : 'text-mute hover:text-ink'
                    }`}
                  >
                    <span className="w-6 font-mono text-[11px]">0{i + 1}</span>
                    <span className="transition-transform duration-500 ease-expo group-hover:translate-x-1.5">{t.nav[id]}</span>
                    <span
                      aria-hidden="true"
                      className={`ml-auto h-2 w-2 bg-accent transition-transform duration-500 ease-expo ${on ? 'scale-100' : 'scale-0'}`}
                    />
                  </a>
                </li>
              )
            })}
          </ol>
        </div>

        <div>
          <p className="mb-4 font-mono text-[11px] tracking-[0.08em] text-mute uppercase">{a.currently}</p>
          <ul className="border-t border-line">
            {a.now.map(([role, org]) => (
              <li key={org} className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 text-[15px]">
                <span>{org}</span>
                <span className="text-right font-mono text-[11px] text-mute uppercase">{role}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[15px] leading-snug text-mute">{a.study}</p>
        </div>

        <div className="hidden lg:block">
          <p className="mb-4 font-mono text-[11px] tracking-[0.08em] text-mute uppercase">{a.reach}</p>
          <ul className="space-y-1.5 font-mono text-[12px]">
            <li>
              <a href={`mailto:${profile.email}`} className="underline-offset-4 hover:text-accent hover:underline">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.phoneHref} className="underline-offset-4 hover:text-accent hover:underline">
                {profile.phone}
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-accent hover:underline"
              >
                LinkedIn <Arrow dir="up-right" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  )
}
