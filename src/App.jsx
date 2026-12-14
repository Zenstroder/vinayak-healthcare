import { useCallback, useEffect, useState } from 'react'
import { getDoctorBySlug, getFirmBySlug } from './data/firms'
import { getSiteContent } from './data/translations'
import { Header } from './components/Header'
import { HomePage } from './pages/HomePage'
import { FirmPage } from './pages/FirmPage'
import { TreatmentsPage } from './pages/TreatmentsPage'
import { DoctorPage } from './pages/DoctorPage'
import { PortalPage } from './pages/PortalPage'

function parseHashRoute() {
  if (typeof window === 'undefined') return { slug: '', wingId: '' }
  const raw = window.location.hash.replace(/^#\/?/, '')
  const [slug = '', wingId = ''] = raw.split('/').filter(Boolean)
  return { slug, wingId }
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false
    const saved = localStorage.getItem('vinayak-theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    return localStorage.getItem('vinayak-lang') === 'hi' ? 'hi' : 'en'
  })

  const [route, setRoute] = useState(parseHashRoute)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('vinayak-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('vinayak-lang', lang)
  }, [lang])

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const { t, firms, specialists } = getSiteContent(lang)
  const isTreatmentsPage = route.slug === 'treatments'
  const isDoctorPage = route.slug === 'doctor'
  const isPortalPage = route.slug === 'portal'
  const rawActiveDoctor = isDoctorPage ? getDoctorBySlug(route.wingId) : null
  const activeDoctor = rawActiveDoctor
    ? specialists.find((d) => d.slug === rawActiveDoctor.slug) || rawActiveDoctor
    : null
  const rawActiveFirm = isTreatmentsPage || isDoctorPage || isPortalPage ? null : getFirmBySlug(route.slug)
  const activeFirm = rawActiveFirm ? firms.find((f) => f.slug === rawActiveFirm.slug) || rawActiveFirm : null

  useEffect(() => {
    if (isTreatmentsPage) {
      document.title = `${t.navTreatments} — ${t.companyName}`
    } else if (isPortalPage) {
      document.title = `${t.navStaffLogin} — ${t.companyName}`
    } else if (activeDoctor) {
      document.title = `${activeDoctor.name} — ${t.companyName}`
    } else {
      document.title = activeFirm ? `${activeFirm.name} — ${t.companyName}` : `${t.companyName} — ${t.topTagline}`
    }
  }, [activeDoctor, activeFirm, isTreatmentsPage, isPortalPage, t])

  const handleNavigate = useCallback((slug, wingId = '') => {
    const nextHash = slug ? (wingId ? `#/${slug}/${wingId}` : `#/${slug}`) : '#/'
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash
    } else {
      setRoute({ slug, wingId })
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="relative min-h-screen flex flex-col health-canvas text-slate-900 dark:text-slate-100 transition-colors duration-300 overflow-x-clip">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 health-grid" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-[22rem] rounded-full bg-gradient-to-r from-blue-400/20 via-blue-300/20 to-blue-400/20 dark:from-blue-700/10 dark:via-amber-300/8 dark:to-blue-800/10 blur-3xl z-0"
      />

      <div className="relative z-10 min-h-screen flex flex-col">
        <Header
          currentSlug={isTreatmentsPage ? 'treatments' : isPortalPage ? 'portal' : activeFirm?.slug || ''}
          onNavigate={handleNavigate}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((prev) => !prev)}
          lang={lang}
          onChangeLang={setLang}
        />

        <main className="flex-1">
          {isTreatmentsPage ? (
            <TreatmentsPage onNavigate={handleNavigate} lang={lang} />
          ) : isPortalPage ? (
            <PortalPage onNavigate={handleNavigate} lang={lang} />
          ) : activeDoctor ? (
            <DoctorPage doctor={activeDoctor} onNavigate={handleNavigate} lang={lang} />
          ) : activeFirm ? (
            <FirmPage firm={activeFirm} initialWingId={route.wingId} onNavigate={handleNavigate} lang={lang} />
          ) : (
            <HomePage onNavigate={handleNavigate} lang={lang} />
          )}
        </main>

        <footer className="border-t border-blue-950/10 dark:border-[#65D0F4]/10 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{t.companyName}</span>
              <span>&bull;</span>
              {firms.map((firm, idx) => (
                <span key={firm.slug} className="inline-flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleNavigate(firm.slug)}
                    className="hover:text-[#2373F4] dark:hover:text-[#65D0F4] transition-colors"
                  >
                    {firm.name}
                  </button>
                  {idx < firms.length - 1 && <span>&bull;</span>}
                </span>
              ))}
            </div>
            <p>&copy; {new Date().getFullYear()} {t.companyName} {t.allRightsReserved}</p>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
