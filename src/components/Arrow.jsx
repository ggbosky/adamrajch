export default function Arrow({ className = '', dir = 'right' }) {
  const rotate = { right: '', up: '-rotate-90', 'up-right': '-rotate-45', down: 'rotate-90' }[dir]
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`inline-block h-[0.85em] w-[0.85em] shrink-0 ${rotate} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  )
}
