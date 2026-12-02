export default function Arrow({ className = '', dir = 'right' }) {
  const rotate = { right: '', up: '-rotate-90', 'up-right': '-rotate-45', down: 'rotate-90' }[dir]
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`inline-block h-[0.8em] w-[0.8em] ${rotate} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
    >
      <path d="M1 8h13M9 3l5 5-5 5" />
    </svg>
  )
}
