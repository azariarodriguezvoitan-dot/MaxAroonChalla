import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Photo from '../components/common/Photo'
import { useLanguage } from '../i18n/LanguageContext'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { gsap } from '../utils/gsap'

export default function HeroSection() {
  const { t } = useLanguage()
  const reduced = usePrefersReducedMotion()
  const root = useRef(null)

  useLayoutEffect(() => {
    const node = root.current
    if (!node || reduced) return undefined

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('[data-hero="portrait"]', { autoAlpha: 0, scale: 1.04, duration: 1.2 })
        .from('[data-hero="meta"]', { y: 12, autoAlpha: 0, duration: 0.5 }, '-=0.8')
        .from(
          '[data-hero="name-line"]',
          { yPercent: 110, duration: 0.95, stagger: 0.09, clearProps: 'transform' },
          '-=0.3',
        )
        .from(
          '[data-hero="statement"]',
          { y: 18, autoAlpha: 0, duration: 0.7 },
          '-=0.5',
        )
        .from('[data-hero="vision-sub"]', { y: 14, autoAlpha: 0, duration: 0.6 }, '-=0.45')
        .fromTo(
          '[data-hero="actions"] > *',
          { y: 14, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            stagger: 0.08,
            clearProps: 'opacity,visibility,transform',
          },
          '-=0.4',
        )

      if (window.matchMedia('(min-width: 1024px)').matches) {
        gsap.to('[data-hero="photo"]', {
          yPercent: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: node,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      }
    }, node)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="hero-minimal" ref={root} aria-labelledby="hero-name">
      {/* Photographie intégrée au décor : aucun cadre, aucun bloc autour du portrait */}
      <div className="hero-backdrop">
        <div className="hero-portrait-large" data-hero="portrait">
          <Photo
            src="/images/hero-portrait.webp"
            alt={t('hero.photoAlt')}
            className="h-full"
            data-hero="photo"
            sizes="100vw"
            priority
          />
        </div>
      </div>

      <div className="container-x hero-minimal-grid">
        <div>
          <span className="hero-identity" data-hero="meta">
            {t('hero.identityLine')}
          </span>

          <h1 className="hero-name-huge mt-6" id="hero-name">
            {['AYÉDESSO', 'MAX AARON', 'CHALLA'].map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.04em]">
                <span className="block" data-hero="name-line">
                  {line}
                </span>
              </span>
            ))}
          </h1>
        </div>

        <div>
          <p className="hero-vision" data-hero="statement">
            {t('hero.visionBefore')} <span className="editorial-accent">{t('hero.visionAccent')}</span>
            {t('hero.visionAfter')}
          </p>

          <p className="hero-vision-sub" data-hero="vision-sub">
            {t('hero.visionSub')}
          </p>

          <div className="hero-actions" data-hero="actions">
            <Link to="/a-propos" className="btn btn-primary">
              {t('hero.cta')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/vision" className="btn btn-ghost">
              {t('hero.visionCta')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
