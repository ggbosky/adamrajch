import { useEffect, useRef, useState } from 'react'
import { profile } from '../content'
import { useLang } from '../lang'
import Reveal from './Reveal'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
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

const field =
  'w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3.5 text-[16px] text-fg placeholder:text-white/45 transition-colors focus:border-accent/70 focus:bg-white/[0.06] focus:outline-none'

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  const f = c.form
  const [copied, setCopied] = useState(false)
  const [needs, setNeeds] = useState([])
  const [status, setStatus] = useState('idle') // idle | missing | opening
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const onCopy = async () => {
    if (await copyText(profile.email)) {
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    }
  }

  const toggle = (n) => setNeeds((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]))

  const onSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '').trim()
    const reach = String(data.get('reach') || '').trim()
    if (!name || !reach) {
      setStatus('missing')
      return
    }
    const brand = String(data.get('brand') || '').trim()
    const message = String(data.get('message') || '').trim()
    const lines = [
      needs.length ? `${f.need} ${needs.join(', ')}` : null,
      brand ? `${f.brand}: ${brand}` : null,
      message ? `\n${message}\n` : null,
      `— ${name}`,
      reach,
    ].filter(Boolean)
    const subject = `${f.subject}${brand ? ` — ${brand}` : ''}`
    setStatus('opening')
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <Reveal className="relative overflow-hidden rounded-[32px] bg-band">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_0%_0%,rgba(69,176,104,0.10),transparent_60%)]" />
          <div className="relative grid grid-cols-1 gap-12 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:p-14">
            <div className="flex flex-col">
              <h2 id="contact-title" className="max-w-[11ch] text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1] font-semibold tracking-[-0.025em]">
                {c.title}
              </h2>
              <p className="mt-5 max-w-[440px] text-[17px] leading-relaxed text-soft">{c.text}</p>

              <dl className="mt-auto grid grid-cols-1 gap-7 border-t border-line pt-8 sm:grid-cols-2 max-lg:mt-12">
                <div>
                  <dt className="text-[14px] text-dim">{c.labels.email}</dt>
                  <dd className="mt-2 flex flex-wrap items-center gap-3">
                    <a href={`mailto:${profile.email}`} className="text-[17px] underline decoration-white/30 underline-offset-4 hover:decoration-accent">
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={onCopy}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[13px] font-semibold transition-colors ${
                        copied ? 'bg-accent text-bg' : 'bg-raise text-soft hover:text-fg'
                      }`}
                    >
                      {copied ? c.copied : c.copy}
                    </button>
                    <span role="status" aria-live="polite" className="sr-only">
                      {copied ? c.copied : ''}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[14px] text-dim">{c.labels.phone}</dt>
                  <dd className="mt-2">
                    <a href={profile.phoneHref} className="text-[17px] underline decoration-white/30 underline-offset-4 tabular-nums hover:decoration-accent">
                      {profile.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[14px] text-dim">{c.labels.linkedin}</dt>
                  <dd className="mt-2">
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[17px] underline decoration-white/30 underline-offset-4 hover:decoration-accent"
                    >
                      in/adam-rajch ↗
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[14px] text-dim">{c.labels.based}</dt>
                  <dd className="mt-2 text-[17px]">{c.based}</dd>
                </div>
              </dl>
            </div>

            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-[24px] border border-line bg-card/90 p-5 sm:p-8"
            >
              <fieldset>
                <legend className="text-[15px] font-semibold">{f.need}</legend>
                <div className="mt-4 flex flex-wrap gap-2">
                  {f.needs.map((n) => {
                    const on = needs.includes(n)
                    return (
                      <button
                        key={n}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(n)}
                        className={`cursor-pointer rounded-full border px-4 py-2.5 text-[15px] transition-colors duration-300 ${
                          on ? 'border-accent bg-accent text-bg' : 'border-white/15 hover:border-white/40'
                        }`}
                      >
                        {n}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[15px] font-semibold">{f.name}</span>
                  <input id="cf-name" name="name" autoComplete="name" placeholder={f.namePh} className={`${field} mt-2`} />
                </label>
                <label className="block">
                  <span className="text-[15px] font-semibold">{f.brand}</span>
                  <input id="cf-brand" name="brand" autoComplete="organization" placeholder={f.brandPh} className={`${field} mt-2`} />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[15px] font-semibold">{f.reach}</span>
                  <input id="cf-reach" name="reach" autoComplete="email" placeholder={f.reachPh} className={`${field} mt-2`} />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[15px] font-semibold">{f.message}</span>
                  <textarea id="cf-message" name="message" rows={4} placeholder={f.messagePh} className={`${field} mt-2 resize-y`} />
                </label>
              </div>

              <button
                type="submit"
                className="mt-6 w-full cursor-pointer rounded-full bg-accent px-6 py-4 text-[16px] font-semibold text-bg shadow-[0_10px_40px_-12px_rgba(69,176,104,0.6)] transition-colors hover:bg-accent-hi"
              >
                {f.submit}
              </button>
              <p role="status" aria-live="polite" className={`mt-4 text-[14px] ${status === 'missing' ? 'text-[#ff8a75]' : 'text-dim'}`}>
                {status === 'missing' && f.missing}
                {status === 'opening' && (
                  <>
                    {f.opening} <span className="text-fg">{profile.email}</span>.
                  </>
                )}
                {status === 'idle' && f.note}
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
