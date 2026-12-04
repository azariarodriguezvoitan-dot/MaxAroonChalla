import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <section className="container-x flex min-h-[70svh] flex-col items-start justify-center pt-32">
      <span className="eyebrow">{t('notFound.eyebrow')}</span>
      <h1 className="h1 mt-6 text-balance">{t('notFound.title')}</h1>
      <p className="lead mt-6 max-w-xl">{t('notFound.text')}</p>
      <Link to="/" className="btn btn-primary mt-9">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t('notFound.link')}
      </Link>
    </section>
  )
}
