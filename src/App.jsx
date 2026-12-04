import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollManager from './components/layout/ScrollManager'
import Seo from './components/common/Seo'
import Home from './pages/Home'
import About from './pages/About'
import Expertises from './pages/Expertises'
import Organisations from './pages/Organisations'
import Vision from './pages/Vision'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { useLanguage } from './i18n/LanguageContext'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { gsap } from './utils/gsap'

const PersistentScene = lazy(() => import('./scenes/PersistentScene'))

/** La scène 3D n'est chargée qu'au repos, et jamais sur mobile. */
function DeferredScene() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(max-width: 767px)').matches) return undefined
    const schedule = window.requestIdleCallback
      ? window.requestIdleCallback.bind(window)
      : (callback) => window.setTimeout(callback, 1200)
    const cancel = window.cancelIdleCallback
      ? window.cancelIdleCallback.bind(window)
      : (id) => window.clearTimeout(id)
    const id = schedule(() => setReady(true), { timeout: 2500 })
    return () => cancel(id)
  }, [])

  return (
    <div className="scene-layer" aria-hidden="true">
      {ready ? (
        <Suspense fallback={<div className="scene-fallback" />}>
          <PersistentScene />
        </Suspense>
      ) : (
        <div className="scene-fallback" />
      )}
    </div>
  )
}

function PageTransition({ children }) {
  const { pathname } = useLocation()
  const reduced = usePrefersReducedMotion()
  const ref = useRef(null)

  useLayoutEffect(() => {
    const node = ref.current
    if (!node || reduced) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        node,
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'all' },
      )
    }, node)

    return () => ctx.revert()
  }, [pathname, reduced])

  return <div ref={ref}>{children}</div>
}

export default function App() {
  const { t } = useLanguage()

  return (
    <div className="app-shell flex min-h-screen flex-col">
      <Seo />
      <ScrollManager />

      <DeferredScene />

      <a href="#main" className="skip-link">
        {t('meta.skip')}
      </a>

      <Navbar />

      <main id="main" className="flex-1">
        <PageTransition>
          <Suspense
            fallback={
              <div className="container-x flex min-h-[60svh] items-center justify-center pt-32 text-sm text-muted">
                {t('ui.loading')}
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/expertises" element={<Expertises />} />
              <Route path="/organisations" element={<Organisations />} />
              <Route path="/vision" element={<Vision />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PageTransition>
      </main>

      <Footer />
    </div>
  )
}
