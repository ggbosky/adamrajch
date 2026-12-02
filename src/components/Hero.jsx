import { useLang } from '../lang'
import Magnetic from './Magnetic'
import Button from './Button'
import portrait from '../assets/adam.jpg'

export default function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden border-b border-line">
      {h.image && (
        <>
          <img src={h.image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/40 via-bg/30 to-bg" />
        </>
      )}

      <div className="mx-auto w-full max-w-[1440px] px-4 pt-28 pb-20 text-center sm:px-8 lg:px-[60px]">
        <div className="rise inline-flex items-center gap-3 text-left" style={{ '--delay': '0ms' }}>
          <img src={portrait} alt="" className="h-12 w-12 rounded-[4px] object-cover object-top" />
          <p className="text-[15px] leading-snug">
            <span className="block font-semibold">Adam Rajch</span>
            <span className="flex items-center gap-2 text-soft">
              <span aria-hidden="true" className="h-2 w-2 bg-accent" />
              {h.status}
            </span>
          </p>
        </div>
        <h1
          id="hero-title"
          className="rise mx-auto mt-8 max-w-[11ch] text-[clamp(3.25rem,8vw,7rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-balance md:max-w-[15ch]"
          style={{ '--delay': '90ms' }}
        >
          {h.title}
        </h1>
        <p
          className="rise mx-auto mt-7 max-w-[560px] text-[17px] leading-relaxed text-soft md:text-[18px]"
          style={{ '--delay': '180ms' }}
        >
          {h.text}
        </p>
        <div className="rise mt-10 flex flex-wrap items-center justify-center gap-3" style={{ '--delay': '270ms' }}>
          <Magnetic>
            <Button href="#contact" arrow>
              {h.primary}
            </Button>
          </Magnetic>
          <Button href="#work" variant="outline">
            {h.secondary}
          </Button>
        </div>
      </div>
    </section>
  )
}
