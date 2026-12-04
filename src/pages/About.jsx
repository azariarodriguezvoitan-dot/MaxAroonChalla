import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Photo from '../components/common/Photo'
import Reveal from '../components/common/Reveal'
import SectionIntro from '../components/common/SectionIntro'
import { useLanguage } from '../i18n/LanguageContext'

export default function About() {
  const { t, dict } = useLanguage()

  return (
    <div className="pt-28 md:pt-36">
      <section className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal variant="left">
            <span className="kicker kicker-editorial">{t('hooks.about')}</span>
            <h1 className="h1 mt-5 text-balance">{t('about.title')}</h1>
            <p className="lead mt-6 max-w-2xl">{t('about.lead')}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <Photo
              src="/images/portrait-waistcoat.webp"
              alt={t('about.imageAlt')}
              className="aspect-[5/4] rounded-[2rem]"
              imgClassName="object-top"
              parallax
            />
          </Reveal>
        </div>
      </section>

      <section className="section hairline section-surface">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionIntro
            eyebrow={t('hooks.biography')}
            index="02"
            editorial
            title={t('about.bioTitle')}
          />
          <Reveal className="space-y-7">
            {dict.about.bio.map((paragraph) => (
              <p key={paragraph} className="measure text-[0.95rem] leading-[1.8] text-muted">
                {paragraph}
              </p>
            ))}
            <p className="editorial mt-8 border-l-2 border-accent pl-6 text-xl leading-snug text-ink">
              {t('vision.quote')}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section hairline">
        <div className="container-x">
          <SectionIntro
            eyebrow={t('hooks.responsibilities')}
            index="03"
            title={t('about.rolesTitle')}
          />
          <ol className="mt-14">
            {dict.about.roles.map((role, index) => (
              <Reveal
                as="li"
                key={role.title}
                delay={index * 0.07}
                className="grid gap-5 border-t border-line py-8 md:grid-cols-[5rem_1fr_1.1fr] md:items-start"
              >
                <span className="font-display text-sm font-bold text-accent">0{index + 1}</span>
                <div>
                  <h3 className="h3">{role.title}</h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {role.org}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-muted">{role.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section hairline section-surface">
        <div className="container-x">
          <SectionIntro
            eyebrow={t('hooks.commitments')}
            index="04"
            editorial
            title={t('about.commitmentsTitle')}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {dict.about.commitments.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="panel p-6">
                <span className="font-display text-sm font-bold text-accent">0{index + 1}</span>
                <h3 className="h3 mt-6">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight hairline">
        <div className="container-x flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="h2 max-w-xl text-balance">{t('about.ctaTitle')}</h2>
          <Reveal>
            <Link to="/expertises" className="btn btn-primary">
              {t('about.ctaLink')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
