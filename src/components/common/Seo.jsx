import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import { seo } from '../../config/seo'
import { socials, whatsappNumber } from '../../config/contact'

const PERSON = 'Ayédesso Max Aaron CHALLA'
const IMAGE = '/images/hero-portrait.webp'

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function setLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

/** Référencement par page : titre, description, canonical, Open Graph et données structurées. */
export default function Seo() {
  const { pathname } = useLocation()
  const { lang } = useLanguage()

  useEffect(() => {
    const entry = seo[pathname] ?? seo['/']
    const content = entry[lang] ?? entry.fr
    const origin = window.location.origin
    const url = `${origin}${pathname}`
    const image = `${origin}${IMAGE}`

    document.title = content.title

    setMeta('name', 'description', content.description)
    setMeta('name', 'robots', 'index, follow')
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', PERSON)
    setMeta('property', 'og:title', content.title)
    setMeta('property', 'og:description', content.description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:image:alt', `Portrait de ${PERSON}`)
    setMeta('property', 'og:locale', lang === 'en' ? 'en_US' : 'fr_FR')
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', content.title)
    setMeta('name', 'twitter:description', content.description)
    setMeta('name', 'twitter:image', image)
    setLink('canonical', url)

    let script = document.getElementById('amac-structured-data')
    if (!script) {
      script = document.createElement('script')
      script.id = 'amac-structured-data'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }

    const structured = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: PERSON,
      jobTitle: lang === 'en'
        ? 'Entrepreneur, professional trainer and business leader'
        : 'Entrepreneur, formateur professionnel et dirigeant',
      description: content.description,
      url: `${origin}/`,
      image,
      ...(whatsappNumber
        ? { telephone: `+${whatsappNumber.replace(/\D/g, '')}` }
        : {}),
      worksFor: [
        { '@type': 'Organization', name: 'Africa Winners Union' },
        { '@type': 'Organization', name: 'Cabinet Good ASo Consulting' },
      ],
      ...(socials.length > 0 ? { sameAs: socials.map((social) => social.href) } : {}),
    }
    script.textContent = JSON.stringify(structured)
  }, [pathname, lang])

  return null
}
