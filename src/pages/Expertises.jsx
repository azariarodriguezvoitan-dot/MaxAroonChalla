import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Photo from '../components/common/Photo'
import Reveal from '../components/common/Reveal'
import SectionIntro from '../components/common/SectionIntro'
import { useLanguage } from '../i18n/LanguageContext'

export default function Expertises() {
  const { t, dict } = useLanguage()

  return (
    <div className="pt-28 md:pt-36">
      <section className="container-x">
        <span className="kicker kicker-editorial">{t('hooks.expertises')}</span>
        <h1 className="h1 mt-5 max-w-4xl text-balance">{t('expertises.title')}</h1>
        <p className="lead mt-7 max-w-2xl">{t('expertises.lead')}</p>
      </section>

      <section className="section">
        <div className="container-x">
          <span className="kicker">{t('hooks.expertisePreview')}</span>
          <div className="mt-10 space-y-14 md:space-y-20">
            {dict.expertises.items.map((item, index) => (
              <article
                key={item.title}
                className="grid items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16"
              >
                <Reveal className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <Photo
                    src={item.image}
                    alt={item.alt}
                    className="aspect-[5/4.2] rounded-[1.75rem]"
                    imgClassName="object-top"
                    parallax
                  />
                </Reveal>
                <Reveal
                  delay={0.1}
                  variant={index % 2 === 0 ? 'left' : 'right'}
                  className={index % 2 === 1 ? 'lg:order-1' : ''}
                >
                  <span className="font-display text-sm font-bold text-accent">0{index + 1}</span>
                  <h2 className="h2 mt-5 text-balance">{item.title}</h2>
                  <p className="editorial mt-4 text-xl leading-snug text-ink">{item.lead}</p>
                  <p className="measure mt-4 text-[0.9rem] leading-[1.8] text-muted">{item.text}</p>
                  <ul className="mt-7 space-y-3">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section hairline section-surface">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionIntro
            eyebrow={t('hooks.method')}
            index="02"
            editorial
            title={t('expertises.methodTitle')}
          />
          <Reveal>
            <p className="lead">{t('expertises.methodText')}</p>
            <div className="mt-9 space-y-4">
              {dict.expertises.methodPoints.map((point, index) => (
                <div key={point} className="flex gap-4 border-b border-line pb-4 last:border-0">
                  <span className="font-display text-sm font-bold text-accent">0{index + 1}</span>
                  <p className="text-sm leading-relaxed text-muted">{point}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-tight hairline">
        <div className="container-x flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="h2 max-w-2xl text-balance">{t('expertises.ctaTitle')}</h2>
          <Reveal>
            <Link to="/contact" className="btn btn-primary">
              {t('expertises.ctaLink')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
