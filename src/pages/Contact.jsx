import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/common/Reveal'
import WhatsAppIcon from '../components/common/WhatsAppIcon'
import { useLanguage } from '../i18n/LanguageContext'
import { getWhatsAppUrl, socials } from '../config/contact'

export default function Contact() {
  const { t, lang } = useLanguage()
  const whatsappUrl = getWhatsAppUrl(lang, t('contact.whatsappPrefill'))

  return (
    <div className="pt-28 md:pt-36">
      <section className="container-x">
        <span className="kicker kicker-editorial">{t('hooks.contact')}</span>
        <h1 className="h1 mt-5 text-balance">{t('contact.title')}</h1>
        <p className="lead mt-7 max-w-2xl">{t('contact.lead')}</p>
      </section>

      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal className="panel p-6 sm:p-8">
            <span className="kicker !text-[0.62rem]">{t('hooks.contact')}</span>
            <h2 className="h3 mt-4">{t('contact.directTitle')}</h2>
            <p className="measure mt-3 text-sm leading-relaxed text-muted">
              {t('contact.directText')}
            </p>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-7"
              >
                {t('contact.whatsappCta')}
                <WhatsAppIcon />
              </a>
            ) : (
              <p className="mt-7 border-l-2 border-accent pl-5 text-sm leading-relaxed text-muted">
                {t('contact.numberPending')}
              </p>
            )}
          </Reveal>

          <Reveal delay={0.1} className="panel p-6 sm:p-8">
            <h2 className="h3">{t('contact.socialTitle')}</h2>
            {socials.length > 0 ? (
              <ul className="mt-6 space-y-1">
                {socials.map((social) => (
                  <li key={social.href} className="border-b border-line last:border-0">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between py-3 text-sm font-semibold transition-colors hover:text-accent"
                    >
                      {social.label}
                      <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-muted">{t('contact.socialPending')}</p>
            )}

            <div className="hairline mt-8 pt-6">
              <h3 className="h3">{t('contact.orgTitle')}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t('contact.orgText')}</p>
              <Link to="/organisations" className="link-line mt-5 text-sm">
                {t('contact.orgLink')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
