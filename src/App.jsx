import { useEffect, useMemo, useState } from 'react'
import { content, sections } from './content'
import { LangContext, getInitialLang } from './lang'
import { useActiveSection } from './hooks/useActiveSection'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Work from './components/Work'
import Services from './components/Services'
import Process from './components/Process'
import About from './components/About'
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
        className="sr-only z-[80] rounded-full bg-accent px-5 py-3 text-sm font-semibold text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.skip}
      </a>
      <Nav active={active} />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Stats />
        <Work />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </LangContext.Provider>
  )
}
