import { getSiteContent } from '../data/translations'

export function Header({ currentSlug, onNavigate, darkMode, onToggleDark, lang, onChangeLang }) {
  const { t, firms } = getSiteContent(lang)

  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/75 dark:bg-slate-950/80 border-b border-blue-950/10 dark:border-[#65D0F4]/15">
      {/* Top Clinical Utility Strip with Language Switcher */}
      <div className="bg-gradient-to-r from-[#2373F4] via-[#578EF5] to-[#2373F4] text-blue-50 text-[11px]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-9 flex items-center justify-between gap-3">
          <p className="font-medium tracking-wide truncate hidden sm:block">
            {t.companyName} &mdash; {t.topTagline}
          </p>
          <p className="font-medium tracking-wide truncate sm:hidden">{t.companyName}</p>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <span className="hidden md:inline text-blue-100/90">{t.opdHoursStrip}</span>
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center p-0.5 rounded-full bg-black/25 border border-white/15"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                  lang === 'en' ? 'bg-white text-blue-950' : 'text-blue-100 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('hi')}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                  lang === 'hi' ? 'bg-white text-blue-950' : 'text-blue-100 hover:text-white'
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('')
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2373F4] to-[#578EF5] dark:from-[#65D0F4] dark:to-[#F2F7A0] text-white dark:text-slate-950 flex items-center justify-center shadow-sm shadow-blue-800/25 group-hover:from-blue-700 group-hover:to-blue-800 transition-all">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="block font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-sm sm:text-base">
              {t.companyName}
            </span>
            <span className="block text-[11px] text-slate-500 dark:text-slate-400">
              {t.groupSubtitle}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('')
            }}
            className={`px-3 py-1.5 rounded-full transition-colors ${
              !currentSlug
                ? 'bg-[#65D0F4]/15 text-[#2373F4] dark:bg-[#2373F4]/15/70 dark:text-[#65D0F4]'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#2373F4] dark:hover:text-[#65D0F4]'
            }`}
          >
            {t.navOverview}
          </a>
          {firms.map((firm) => (
            <a
              key={firm.slug}
              href={`#/${firm.slug}`}
              onClick={(e) => {
                e.preventDefault()
                onNavigate(firm.slug)
              }}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                currentSlug === firm.slug
                  ? 'bg-[#65D0F4]/15 text-[#2373F4] dark:bg-[#2373F4]/15/70 dark:text-[#65D0F4]'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#2373F4] dark:hover:text-[#65D0F4]'
              }`}
            >
              {firm.shortName}
            </a>
          ))}
          <a
            href="#/treatments"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('treatments')
            }}
            className={`px-3 py-1.5 rounded-full transition-colors ${
              currentSlug === 'treatments'
                ? 'bg-[#65D0F4]/15 text-[#2373F4] dark:bg-[#2373F4]/15/70 dark:text-[#65D0F4]'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#2373F4] dark:hover:text-[#65D0F4]'
            }`}
          >
            {t.navTreatments}
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={
              darkMode
                ? 'Sunglasses on (dark mode) — switch to light mode'
                : 'Sunglasses off (light mode) — switch to dark mode'
            }
            title={darkMode ? 'Sunglasses On (Dark Mode)' : 'Sunglasses Off (Light Mode)'}
            className="w-10 h-9 rounded-full border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900 text-slate-700 dark:text-amber-300 hover:border-slate-300 dark:hover:border-slate-600 flex items-center justify-center transition-colors"
          >
            {darkMode ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path
                  d="M2.5 11.5h1.5m16 0h1.5M9.5 11.5h5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M3.75 10.5c0-.55.45-1 1-1h4.5c.55 0 1 .45 1 1v1.75a3.25 3.25 0 01-6.5 0V10.5z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M13.75 10.5c0-.55.45-1 1-1h4.5c.55 0 1 .45 1 1v1.75a3.25 3.25 0 01-6.5 0V10.5z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M5.5 11.2l1.2-1.1M15.5 11.2l1.2-1.1"
                  stroke="#0f172a"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path
                  d="M2.5 11.5h1.25m16.5 0h1.25M10.25 11.5h3.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M3.75 10.5c0-.55.45-1 1-1h4.5c.55 0 1 .45 1 1v1.75a3.25 3.25 0 01-6.5 0V10.5z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M13.75 10.5c0-.55.45-1 1-1h4.5c.55 0 1 .45 1 1v1.75a3.25 3.25 0 01-6.5 0V10.5z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M4 19L20 5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          <a
            href="#/portal"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('portal')
            }}
            className={`hidden sm:inline-flex items-center px-3.5 py-2 rounded-full border text-xs font-semibold transition-colors ${
              currentSlug === 'portal'
                ? 'bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 border-transparent'
                : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#2373F4]'
            }`}
          >
            {t.navStaffLogin}
          </a>

          <a
            href="#visit"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#2373F4] to-[#578EF5] dark:from-[#65D0F4] dark:to-[#F2F7A0] text-white dark:text-slate-950 text-sm font-medium hover:from-[#578EF5] hover:to-[#65D0F4] transition-all shadow-sm shadow-blue-800/20"
          >
            {t.bookAppointment}
          </a>
        </div>
      </div>

      {/* Mobile / Tablet Firm Bar */}
      <div className="lg:hidden border-t border-slate-200/70 dark:border-slate-800/80 overflow-x-auto">
        <div className="max-w-6xl mx-auto px-5 py-2 flex items-center gap-2 text-xs font-medium whitespace-nowrap">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('')
            }}
            className={`px-3 py-1.5 rounded-full transition-colors ${
              !currentSlug
                ? 'bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.navOverview}
          </a>
          {firms.map((firm) => (
            <a
              key={firm.slug}
              href={`#/${firm.slug}`}
              onClick={(e) => {
                e.preventDefault()
                onNavigate(firm.slug)
              }}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                currentSlug === firm.slug
                  ? 'bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300'
              }`}
            >
              {firm.shortName}
            </a>
          ))}
          <a
            href="#/treatments"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('treatments')
            }}
            className={`px-3 py-1.5 rounded-full transition-colors ${
              currentSlug === 'treatments'
                ? 'bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.navTreatments}
          </a>
          <a
            href="#/portal"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('portal')
            }}
            className={`px-3 py-1.5 rounded-full transition-colors ${
              currentSlug === 'portal'
                ? 'bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.navStaffLogin}
          </a>
        </div>
      </div>
    </header>
  )
}
