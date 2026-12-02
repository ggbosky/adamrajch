import { useLang } from '../lang'
import Arrow from './Arrow'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="flex flex-col gap-3 px-4 py-6 font-mono text-[11px] tracking-[0.06em] text-mute uppercase sm:flex-row sm:items-center sm:justify-between md:px-8">
      <span>© 2026 Adam Rajch</span>
      <span>{t.footer.set}</span>
      <a href="#top" className="inline-flex items-center gap-2 text-ink hover:text-accent">
        {t.footer.top} <Arrow dir="up" />
      </a>
    </footer>
  )
}
