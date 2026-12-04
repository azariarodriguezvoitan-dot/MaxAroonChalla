import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import HeroSection from '../sections/HeroSection'
import Photo from '../components/common/Photo'
import Reveal from '../components/common/Reveal'
import SectionIntro from '../components/common/SectionIntro'
import { useLanguage } from '../i18n/LanguageContext'

export default function Home() {
  const { t, dict } = useLanguage()

  return (
    <>
      <HeroSection />

      {/* Présentation courte */}
      <section className="section hairline section-surface" id="introduction">
        <div className="container-x grid items-center gap-11 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <Photo
              src="/images/portrait-blue.webp"
              alt={t('home.introImageAlt')}
              className="aspect-[4/5] rounded-[2rem] lg:aspect-[5/4.6]"
              imgClassName="object-top"
              parallax
            />
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionIntro
              eyebrow={t('hooks.intro')}
              index="01"
              title={t('home.introTitle')}
              text={t('home.introText')}
            />
            <ul className="mt-8 space-y-4">
              {dict.home.introPoints.map((point, index) => (
                <Reveal
                  as="li"
                  key={point}
                  delay={index * 0.07}
                  className="flex gap-4 border-b border-line pb-4 last:border-0"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-muted">{point}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.15}>
              <Link to="/a-propos" className="link-line mt-8">
                {t('home.introLink')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Aperçu des expertises */}
      <section className="section hairline">
        <div className="container-x">
          <SectionIntro
            eyebrow={t('hooks.expertisePreview')}
            index="02"
            editorial
            title={t('home.expertiseTitle')}
            text={t('home.expertiseIntro')}
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-[var(--line)] sm:grid-cols-2">
            {dict.home.expertises.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.06}
                variant={index % 2 === 0 ? 'mask' : 'rise'}
                className="bg-[var(--surface)] p-6 sm:p-8"
              >
                <span className="font-display text-sm font-bold text-accent">
                  0{index + 1}
                </span>
                <h3 className="h3 mt-5">{item.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <Link to="/expertises" className="btn btn-ghost">
              {t('home.expertiseLink')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Aperçu des organisations */}
      <section className="section hairline section-surface">
        <div className="container-x">
          <SectionIntro
            eyebrow={t('hooks.organisations')}
            index="03"
            title={t('home.orgTitle')}
            text={t('home.orgIntro')}
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {dict.home.orgs.map((org, index) => (
              <Reveal key={org.name} delay={index * 0.1}>
                <Link
                  to="/organisations"
                  className="group grid gap-0 overflow-hidden rounded-[1.75rem] border border-line bg-[var(--raised)] sm:grid-cols-[0.85fr_1.15fr]"
                >
                  <Photo
                    src={index === 0 ? '/images/youth-flag.webp' : '/images/training-group.webp'}
                    alt={t(`home.orgImagesAlt.${index}`)}
                    className="aspect-[4/3] h-full sm:aspect-auto"
                    imgClassName="object-top"
                    parallax
                  />
                  <div className="p-6 sm:p-7">
                    <span className="eyebrow !text-[0.65rem]">{org.role}</span>
                    <h3 className="h3 mt-5">{org.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{org.text}</p>
                    <span className="link-line mt-6 text-sm">
                      {t('ui.discover')}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Aperçu de la vision */}
      <section className="section hairline overflow-hidden">
        <div className="container-x">
          <SectionIntro
            eyebrow={t('hooks.visionPreview')}
            index="04"
            editorial
            title={t('home.visionTitle')}
            text={t('home.visionText')}
            align="center"
          />
          <div className="mt-11 grid gap-7 md:grid-cols-3">
            {dict.home.pillars.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={index * 0.09}
                className="hairline pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0"
              >
                <span className="font-display text-sm font-bold text-accent">0{index + 1}</span>
                <h3 className="h3 mt-4">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{pillar.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal variant="mask" className="mx-auto mt-10 max-w-2xl text-center">
            <p className="editorial text-xl leading-snug text-ink md:text-2xl">
              {t('vision.quote').replace('« ', '').replace(' »', '')}
            </p>
          </Reveal>
          <Reveal className="mt-10 text-center">
            <Link to="/vision" className="btn btn-primary">
              {t('home.visionLink')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Invitation finale */}
      <section className="section-tight hairline section-surface">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <Reveal variant="left">
            <Photo
              src="/images/orange-blazer.webp"
              alt={t('home.ctaImageAlt')}
              className="aspect-[4/3] rounded-[1.5rem] lg:aspect-[5/4.4]"
              imgClassName="object-top"
              parallax
            />
          </Reveal>
          <Reveal delay={0.08}>
            <span className="kicker kicker-editorial">{t('hooks.contact')}</span>
            <h2 className="h2 mt-5 max-w-2xl text-balance">{t('home.ctaTitle')}</h2>
            <p className="lead mt-4 max-w-xl">{t('home.ctaText')}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/a-propos" className="btn btn-primary">
                {t('home.ctaPrimary')}
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                {t('home.ctaSecondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
