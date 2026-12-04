import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { navLinks } from '../../config/navigation'
import { useLanguage } from '../../i18n/LanguageContext'
import { getWhatsAppUrl, socials } from '../../config/contact'
import WhatsAppIcon from '../common/WhatsAppIcon'

export default function Footer() {
  const { t, lang } = useLanguage()
  const whatsappUrl = getWhatsAppUrl(lang, t('contact.whatsappPrefill'))

  return (
    <footer className="hairline section-tight mt-10">
      <div className="container-x grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="font-display text-xl font-extrabold tracking-tight">
            Ayédesso <span className="text-accent">Challa</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{t('footer.tagline')}</p>
        </div>

        <nav aria-label={t('footer.navTitle')}>
          <h2 className="eyebrow !text-[0.65rem]">{t('footer.navTitle')}</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm transition-colors hover:text-accent">
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow !text-[0.65rem]">{t('footer.contactTitle')}</h2>
          <p className="mt-5 text-sm text-muted">{t('footer.note')}</p>
          <ul className="mt-3 space-y-2">
            {whatsappUrl && (
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm transition-colors hover:text-accent"
                >
                  {t('contact.whatsappCta')}
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                </a>
              </li>
            )}
            {socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-sm transition-colors hover:text-accent"
                >
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="link-line mt-4 text-sm">
            {t('nav.contact')}
            <ArrowUp className="h-3.5 w-3.5 rotate-45" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="container-x hairline mt-10 pt-6 text-xs text-muted">
        <p>
          © {new Date().getFullYear()} Ayédesso Max Aaron CHALLA. {t('footer.rights')}
        </p>
      </div>
    </footer>
  )
}
