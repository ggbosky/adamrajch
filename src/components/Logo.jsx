import avatar from '../assets/avatar.jpg'

export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src={avatar}
        alt=""
        width="40"
        height="40"
        className="h-10 w-10 shrink-0 rounded-full border-2 border-accent bg-white object-cover"
      />
      <span className="font-display text-[15px] leading-[1.05] font-semibold tracking-[-0.02em]">
        Adam
        <br />
        Rajch
      </span>
    </span>
  )
}
