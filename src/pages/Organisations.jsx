import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Photo from '../components/common/Photo'
import Reveal from '../components/common/Reveal'
import SectionIntro from '../components/common/SectionIntro'
import { useLanguage } from '../i18n/LanguageContext'

export default function Organisations() {
  const { t, dict } = useLanguage()

  const blocks = [
    {
      label: t('organisations.awuLabel'),
      name: t('organisations.awuName'),
      lead: t('organisations.awuLead'),
      text: dict.organisations.awuText,
      points: dict.organisations.awuPoints,
      image: '/images/youth-flag.webp',
      alt: t('organisations.awuImageAlt'),
    },
    {
      label: t('organisations.gasoLabel'),
      name: t('organisations.gasoName'),
      lead: t('organisations.gasoLead'),
      text: dict.organisations.gasoText,
      points: dict.organisations.gasoPoints,
      image: '/images/speaker-white.webp',
      alt: t('organisations.gasoImageAlt'),
    },
  ]

  return (
    <div className="pt-28 md:pt-36">
      <section className="container-x">
        <span className="kicker kicker-editorial">{t('hooks.organisations')}</span>
        <h1 className="h1 mt-5 max-w-5xl text-balance">{t('organisations.title')}</h1>
        <p className="lead mt-7 max-w-2xl">{t('organisations.lead')}</p>
      </section>

      {blocks.map((block, index) => (
        <section key={block.name} className="section hairline section-surface">
          <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <Reveal className={index % 2 === 1 ? 'lg:order-2' : ''}>
              <Photo
                src={block.image}
                alt={block.alt}
                className="aspect-[4/5] rounded-[2rem] lg:aspect-[5/4.6]"
                imgClassName="object-top"
                parallax
              />
            </Reveal>
            <Reveal
              delay={0.1}
              variant={index % 2 === 0 ? 'right' : 'left'}
              className={index % 2 === 1 ? 'lg:order-1' : ''}
            >
              <span className="kicker !text-[0.65rem]">{block.label}</span>
              <h2 className="h2 mt-5 text-balance">{block.name}</h2>
              <p className="editorial mt-5 text-xl leading-snug text-ink">{block.lead}</p>
              <div className="mt-5 space-y-5">
                {block.text.map((paragraph) => (
                  <p key={paragraph} className="measure text-[0.9rem] leading-[1.8] text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
                {block.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section hairline overflow-hidden">
        <div className="container-x">
          <SectionIntro
            eyebrow={t('hooks.synergy')}
            index="03"
            editorial
            title={t('organisations.synergyTitle')}
            text={t('organisations.synergyText')}
            align="center"
          />
          <Reveal className="mt-11 text-center">
            <Link to="/vision" className="btn btn-primary">
              {t('organisations.ctaLink')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
