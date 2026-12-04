import { Link } from 'react-router-dom'
import { ArrowUpRight, Quote } from 'lucide-react'
import Photo from '../components/common/Photo'
import Reveal from '../components/common/Reveal'
import { useLanguage } from '../i18n/LanguageContext'

export default function Vision() {
  const { t, dict } = useLanguage()

  return (
    <div className="pt-28 md:pt-36">
      <section className="container-x">
        <span className="kicker kicker-editorial">{t('hooks.vision')}</span>
        <h1 className="h1 mt-5 max-w-5xl text-balance">{t('vision.title')}</h1>
        <p className="lead mt-8 max-w-3xl">{t('vision.lead')}</p>
      </section>

      <section className="section hairline overflow-hidden">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <span className="kicker">{t('vision.introEyebrow')}</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="h2 text-balance">{t('vision.introTitle')}</h2>
            <p className="lead mt-7 max-w-2xl">{t('vision.introText')}</p>
          </Reveal>
        </div>
      </section>

      <section className="hairline section-surface">
        <div className="container-x py-6">
          <span className="kicker">{t('hooks.pillars')}</span>
        </div>
        {dict.vision.pillars.map((pillar, index) => (
          <article key={pillar.number} className="hairline">
            <div className="container-x grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1fr] lg:gap-20">
              <Reveal className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <Photo
                  src={pillar.image}
                  alt={pillar.alt}
                  className="aspect-[5/4] rounded-[2rem]"
                  imgClassName="object-top"
                  parallax
                />
              </Reveal>
              <Reveal
                delay={0.1}
                variant={index % 2 === 0 ? 'left' : 'right'}
                className={index % 2 === 1 ? 'lg:order-1' : ''}
              >
                <span className="font-display text-6xl font-extrabold leading-none text-accent/30 md:text-8xl">
                  {pillar.number}
                </span>
                <h2 className="h2 mt-7 text-balance">{pillar.title}</h2>
                <p className="measure mt-6 text-[0.95rem] leading-[1.8] text-muted">{pillar.text}</p>
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      <section className="section overflow-hidden">
        <div className="container-x">
          <Reveal className="mx-auto max-w-4xl text-center">
            <Quote className="mx-auto h-8 w-8 text-accent" aria-hidden="true" />
            <p className="editorial mt-8 text-2xl leading-snug text-ink text-balance md:text-4xl">
              {t('vision.quote').replace('« ', '').replace(' »', '')}
            </p>
            <p className="kicker mt-10 justify-center">{t('hooks.quote')}</p>
          </Reveal>
        </div>
      </section>

      <section className="section-tight hairline section-surface">
        <div className="container-x flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 className="h2 max-w-2xl text-balance">{t('vision.closingTitle')}</h2>
            <p className="lead mt-4 max-w-xl">{t('vision.closingText')}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/contact" className="btn btn-primary">
              {t('vision.ctaLink')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
