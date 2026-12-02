import { useEffect, useRef, useState } from 'react'
import { profile } from '../content'
import { useLang } from '../lang'
import Reveal from './Reveal'
import Arrow from './Arrow'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for insecure contexts / older browsers
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    ta.remove()
    return ok
  }
}

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  const [state, setState] = useState('idle') // idle | copied | failed
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const onCopy = async () => {
    const ok = await copyText(profile.email)
    setState(ok ? 'copied' : 'failed')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2200)
  }

  const label = state === 'copied' ? c.copied : state === 'failed' ? c.copyFailed : c.copyHint

  const links = [
    { k: c.email, v: c.mailto, href: `mailto:${profile.email}` },
    { k: c.phone, v: profile.phone, href: profile.phoneHref },
    { k: c.linkedin, v: profile.linkedinLabel, href: profile.linkedin, ext: true },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-paper">
      <div className="flex items-end justify-between border-b border-line px-4 pt-14 pb-5 md:px-8 md:pt-24">
        <Reveal as="h2" id="contact-title" className="text-[clamp(2rem,4.5vw,4rem)] leading-[0.95] font-medium tracking-[-0.045em] text-balance">
          <span className="mb-4 block font-mono text-[11px] font-normal tracking-[0.08em] text-mute uppercase">04 / {c.title}</span>
          {c.heading}
        </Reveal>
      </div>

      <div className="border-b border-line px-4 py-10 md:px-8 md:py-16">
        <button
          type="button"
          onClick={onCopy}
          className="group block w-full cursor-pointer text-left"
          aria-describedby="copy-status"
        >
          <span className="relative inline-block max-w-full text-[clamp(2.1rem,8.6vw,9.5rem)] leading-[0.95] font-semibold tracking-[-0.055em] break-all transition-colors duration-500 ease-expo group-hover:text-accent sm:break-normal">
            {profile.email.split('@')[0]}
            <span className="text-mute transition-colors duration-500 group-hover:text-accent">@</span>
            {profile.email.split('@')[1]}
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-0 h-[3px] w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-x-100 md:h-1"
            />
          </span>
        </button>
        <p
          id="copy-status"
          role="status"
          aria-live="polite"
          className={`mt-6 flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors duration-300 ${
            state === 'copied' ? 'text-accent' : 'text-mute'
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-2 w-2 transition-colors duration-300 ${state === 'copied' ? 'bg-accent' : 'bg-ink/30'}`}
          />
          {label}
        </p>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-3">
        {links.map((l) => (
          <li key={l.k} className="border-b border-line md:border-r md:last:border-r-0">
            <a
              href={l.href}
              {...(l.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group relative flex items-center justify-between gap-4 px-4 py-6 md:px-8 md:py-8"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-expo group-hover:scale-y-100"
              />
              <span className="relative transition-colors duration-300 group-hover:text-paper">
                <span className="block font-mono text-[11px] tracking-[0.08em] text-mute uppercase transition-colors duration-300 group-hover:text-paper/60">
                  {l.k}
                </span>
                <span className="mt-2 block text-xl tracking-[-0.02em]">{l.v}</span>
              </span>
              <Arrow
                dir={l.ext ? 'up-right' : 'right'}
                className="relative text-xl transition-[color,translate] duration-500 ease-expo group-hover:translate-x-1 group-hover:text-accent"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
