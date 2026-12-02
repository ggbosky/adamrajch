import Arrow from './Arrow'

const styles = {
  primary: 'bg-accent text-bg hover:bg-accent-hi',
  outline: 'border border-white/25 text-fg hover:border-white/60 hover:bg-white/5',
  dark: 'bg-raise text-fg hover:bg-[#262b26]',
}

export default function Button({ href, variant = 'primary', arrow = false, className = '', children, ...rest }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-[4px] px-6 py-3.5 text-[15px] font-semibold whitespace-nowrap transition-colors duration-300 ease-expo ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
      {arrow && <Arrow className="transition-transform duration-500 ease-expo group-hover:translate-x-0.5" />}
    </Tag>
  )
}
