import { useEffect, useState } from 'react'
import { profile, sections } from '../content'
import { useLang } from '../lang'
import Logo from './Logo'

function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div role="group" aria-label="Language" className="flex rounded-full bg-card/90 p-1">
      {['en', 'cs'].map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`h-9 w-10 cursor-pointer rounded-full text-[13px] font-semibold uppercase transition-colors duration-300 ${
            lang === l ? 'bg-raise text-fg' : 'text-dim hover:text-fg'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

export default function Nav({ active }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-b from-bg/90 to-transparent transition-opacity duration-500 ${
          scrolled || open ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="relative mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-4 sm:px-8 lg:px-[60px] lg:py-[18px]">
        <a href="#top" aria-label="Adam Rajch — home">
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center rounded-full bg-card/85 p-1.5 backdrop-blur-md">
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`block rounded-full px-4 py-2.5 text-[16px] transition-colors duration-300 ${
                    active === id ? 'bg-raise text-fg' : 'text-soft hover:text-fg'
                  }`}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <LangSwitch />
          </div>
          <a
            href={profile.phoneHref}
            className="hidden rounded-full bg-card/90 px-5 py-3.5 text-[15px] font-medium tabular-nums transition-colors hover:bg-raise xl:block"
          >
            {profile.phone}
          </a>
          <a
            href="#contact"
            className="hidden rounded-full bg-accent px-6 py-3.5 text-[15px] font-semibold text-bg transition-colors hover:bg-accent-hi sm:block"
          >
            {t.navCta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-card/90 px-5 text-[15px] font-medium lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span className={`absolute left-0 h-[2px] w-full rounded bg-fg transition-transform duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-[2px] w-full rounded bg-fg transition-transform duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
            </span>
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={`relative mx-4 origin-top rounded-[28px] border border-line bg-card p-3 transition-[opacity,transform] duration-500 ease-expo sm:mx-8 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
        }`}
      >
        <ul>
          {sections.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-2xl tracking-[-0.015em] hover:bg-raise"
              >
                {t.nav[id]}
                {active === id && <span className="h-2 w-2 rounded-full bg-accent" />}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-line px-2 pt-4 pb-1">
          <LangSwitch />
          <a href={profile.phoneHref} className="text-[15px] text-soft tabular-nums">
            {profile.phone}
          </a>
        </div>
      </div>
    </header>
  )
}
