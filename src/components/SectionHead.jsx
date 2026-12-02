import Reveal from './Reveal'

export default function SectionHead({ index, title, meta }) {
  return (
    <div className="flex items-end justify-between gap-6 border-b border-line px-4 pb-5 pt-14 md:px-8 md:pt-20">
      <Reveal as="h2" className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[0.92] tracking-[-0.045em]">
        <span className="mb-4 block font-mono text-[11px] font-normal tracking-[0.08em] text-mute uppercase">
          {index} /
        </span>
        {title}
      </Reveal>
      {meta && <span className="shrink-0 pb-1 font-mono text-[11px] tracking-[0.08em] text-mute uppercase">{meta}</span>}
    </div>
  )
}
