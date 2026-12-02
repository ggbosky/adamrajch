export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="grid h-10 w-10 place-items-center rounded-[4px] bg-accent text-bg font-display text-[13px] font-bold tracking-[-0.04em] "
      >
        AR
      </span>
      <span className="font-display text-[15px] leading-[1.05] font-semibold tracking-[-0.02em]">
        Adam
        <br />
        Rajch
      </span>
    </span>
  )
}
