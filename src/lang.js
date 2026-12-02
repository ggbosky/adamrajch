import { createContext, useContext } from 'react'

export const LangContext = createContext(null)
export const useLang = () => useContext(LangContext)

export function getInitialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'cs') return saved
  } catch {
    /* storage unavailable */
  }
  if (typeof navigator !== 'undefined' && /^(cs|sk)\b/i.test(navigator.language || '')) return 'cs'
  return 'en'
}
