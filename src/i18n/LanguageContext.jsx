import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import fr from './fr'
import en from './en'

const STORAGE_KEY = 'amac-lang'
const dictionaries = { fr, en }
const LanguageContext = createContext(null)

function readInitialLanguage() {
  if (typeof window === 'undefined') return 'fr'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    /* localStorage indisponible */
  }
  return 'fr'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* stockage indisponible */
    }
  }, [lang])

  const value = useMemo(() => {
    const dict = dictionaries[lang]
    const lookup = (path) =>
      path.split('.').reduce((node, key) => (node == null ? undefined : node[key]), dict)

    return {
      lang,
      dict,
      setLang,
      toggleLanguage: () => setLang((current) => (current === 'fr' ? 'en' : 'fr')),
      t: (path) => {
        const found = lookup(path)
        if (typeof found === 'string') return found
        if (found == null && lang !== 'fr') {
          const fallback = path
            .split('.')
            .reduce((node, key) => (node == null ? undefined : node[key]), dictionaries.fr)
          return typeof fallback === 'string' ? fallback : path
        }
        return path
      },
    }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage doit être utilisé dans LanguageProvider')
  return context
}
