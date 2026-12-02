import { profile, sections } from '../content'
import { useLang } from '../lang'
import Logo from './Logo'
import Button from './Button'
import Arrow from './Arrow'

export default function Footer() {
  const { t } = useLang()
  const f = t.footer
  const link = 'text-[15px] text-soft transition-colors hover:text-fg'

  return (
    <footer className="border-t border-line bg-band">
      <div className="mx-auto max-w-[1440px] px-4 pt-20 sm:px-8 lg:px-[60px]">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-[330px] text-[15px] leading-relaxed text-soft">{f.blurb}</p>
            <Button href="#contact" className="mt-6 px-5 py-2.5">
              {t.navCta}
            </Button>
          </div>
          <div>
            <h2 className="font-sans text-[15px] font-semibold">{f.contact}</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={`mailto:${profile.email}`} className={link}>
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.phoneHref} className={`${link} tabular-nums`}>
                  {profile.phone}
                </a>
              </li>
              <li className="text-[15px] text-soft">{t.contact.based}</li>
            </ul>
          </div>
          <div>
            <h2 className="font-sans text-[15px] font-semibold">{f.site}</h2>
            <ul className="mt-4 space-y-2.5">
              {sections.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className={link}>
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-sans text-[15px] font-semibold">{f.elsewhere}</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-1.5`}>
                  LinkedIn <Arrow dir="up-right" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-20 font-display text-[clamp(3rem,9.5vw,9rem)] leading-[0.9] font-semibold tracking-[-0.035em] text-white/[0.05] select-none"
        >
          {f.slogan}
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-line py-7 text-[14px] text-dim sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Adam Rajch</span>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-fg">
            {f.top} <Arrow dir="up" />
          </a>
        </div>
      </div>
    </footer>
  )
}
