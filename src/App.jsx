import { useEffect, useMemo, useState } from 'react'
import { content, sections } from './content'
import { LangContext, getInitialLang } from './lang'
import { useActiveSection } from './hooks/useActiveSection'
import TopBar from './components/TopBar'
import Hero from './components/Hero'
import Aside from './components/Aside'
import Work from './components/Work'
import Approach from './components/Approach'
import Credentials from './components/Credentials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [lang, setLang] = useState(getInitialLang)
  const t = content[lang]
  const active = useActiveSection(sections)
  const ctx = useMemo(() => ({ lang, setLang, t }), [lang, t])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang, t])

  return (
    <LangContext.Provider value={ctx}>
      <a
        href="#main"
        className="sr-only z-[80] bg-ink px-4 py-3 font-mono text-xs text-paper uppercase focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        {t.skip}
      </a>
      <div aria-hidden="true" className="grain" />

      <div className="mx-auto max-w-[1720px] overflow-x-clip min-[1721px]:border-x min-[1721px]:border-line">
        <TopBar active={active} />
        <main id="main">
          <Hero />
          <div className="lg:flex">
            <Aside active={active} />
            <div className="min-w-0 flex-1">
              <Work />
              <Approach />
              <Credentials />
            </div>
          </div>
          <Contact />
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  )
}
