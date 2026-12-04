import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Languages, Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks } from '../../config/navigation'
import WhatsAppIcon from '../common/WhatsAppIcon'
import { getWhatsAppUrl } from '../../config/contact'
import { useLanguage } from '../../i18n/LanguageContext'
import { useTheme } from '../../contexts/ThemeContext'

export default function Navbar() {
  const { t, lang, toggleLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const whatsappUrl = getWhatsAppUrl(lang, t('contact.whatsappPrefill'))

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className="nav-shell"
      data-scrolled={scrolled ? 'true' : 'false'}
      data-over-hero={pathname === '/' ? 'true' : 'false'}
    >
      <nav
        className="container-x nav-inner grid grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]"
        aria-label={t('nav.home')}
      >
        <Link to="/" className="flex items-center justify-self-start" aria-label={t('meta.home')}>
          <span className="font-display text-[0.95rem] font-extrabold tracking-[-0.035em]">
            Ayédesso <span className="text-accent">Challa</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex lg:justify-self-center xl:gap-10">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className="nav-link"
                data-active={pathname === link.to ? 'true' : 'false'}
              >
                {t(link.key)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 justify-self-end sm:gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="icon-btn !h-9 !w-auto gap-1.5 px-2.5 text-[0.68rem] font-bold tracking-wider"
            aria-label={t('meta.langToggle')}
            title={t('meta.langToggle')}
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="icon-btn !h-9 !w-9"
            aria-label={t('meta.themeToggle')}
            title={t('meta.themeToggle')}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <span className="hidden sm:inline-flex">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-nav"
              >
                <span className="btn-nav-mark" aria-hidden="true" />
                {t('nav.contactCta')}
                <WhatsAppIcon />
              </a>
            ) : (
              <Link to="/contact" className="btn btn-primary btn-nav">
                <span className="btn-nav-mark" aria-hidden="true" />
                {t('nav.contactCta')}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            )}
          </span>

          <span className="lg:hidden">
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="icon-btn !h-9 !w-9"
              aria-label={open ? t('meta.close') : t('meta.menu')}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </span>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className="mobile-panel lg:hidden"
        style={{
          maxHeight: open ? '30rem' : '0rem',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          overflow: 'hidden',
        }}
        aria-hidden={!open}
      >
        <ul className="container-x pb-6 pt-2">
          {navLinks.map((link, index) => (
            <li
              key={link.to}
              className="border-b border-line last:border-0"
              style={{
                transform: open ? 'translateY(0)' : 'translateY(10px)',
                opacity: open ? 1 : 0,
                transition: `opacity 0.35s ease ${index * 40}ms, transform 0.35s ease ${index * 40}ms`,
              }}
            >
              <NavLink
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between py-3 font-display text-base font-semibold ${
                    isActive ? 'text-accent' : 'text-ink'
                  }`
                }
              >
                {t(link.key)}
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </NavLink>
            </li>
          ))}
          <li className="pt-4 sm:hidden">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn btn-primary w-full"
              >
                {t('nav.contactCta')}
                <WhatsAppIcon />
              </a>
            ) : (
              <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                {t('nav.contactCta')}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            )}
          </li>
        </ul>
      </div>
    </header>
  )
}
