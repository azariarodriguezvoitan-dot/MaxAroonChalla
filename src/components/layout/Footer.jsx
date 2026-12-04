import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { navLinks } from '../../config/navigation'
import { useLanguage } from '../../i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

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
