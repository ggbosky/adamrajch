import { useLang } from '../lang'
import Magnetic from './Magnetic'
import Button from './Button'
import portrait from '../assets/adam.jpg'

export default function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      {h.image ? (
        <>
          <img src={h.image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/40 via-bg/30 to-bg" />
        </>
      ) : (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_38%,#262b26_0%,#141714_55%,#0e100e_100%)]" />
          {/* studio floor */}
          <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.025))] [mask-image:linear-gradient(to_bottom,transparent,#000)]" />
          <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.035)_0_1px,transparent_1px_120px)] [mask-image:linear-gradient(to_bottom,transparent,#000_70%)] [transform:perspective(600px)_rotateX(60deg)] origin-bottom" />
          <p className="absolute inset-x-0 bottom-[-0.18em] hidden text-center sm:block font-display text-[clamp(7rem,30vw,30rem)] leading-none font-bold tracking-[-0.07em] whitespace-nowrap text-white/[0.035] select-none">
            Adam Rajch
          </p>
        </div>
      )}

      <div className="mx-auto w-full max-w-[1440px] px-4 pt-28 pb-20 text-center sm:px-8 lg:px-[60px]">
        <p
          className="rise mx-auto inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-card/60 py-1.5 pr-4 pl-1.5 text-[14px] text-soft backdrop-blur-sm"
          style={{ '--delay': '0ms' }}
        >
          <img src={portrait} alt="Adam Rajch" className="h-8 w-8 rounded-full object-cover object-top" />
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative h-2 w-2 rounded-full bg-accent" />
          </span>
          {h.status}
        </p>
        <h1
          id="hero-title"
          className="rise mx-auto mt-7 max-w-[11ch] text-[clamp(3.25rem,8vw,7rem)] md:max-w-[15ch] leading-[0.95] font-semibold tracking-[-0.045em] text-balance"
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
            <Button href="#contact" arrow className="shadow-[0_10px_40px_-10px_rgba(69,176,104,0.55)]">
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
