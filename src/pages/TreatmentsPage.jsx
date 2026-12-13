import { useState } from 'react'
import { getSiteContent } from '../data/translations'
import { InquirySection } from '../components/InquirySection'
import { Reveal } from '../components/Reveal'

function TreatmentGroup({ title, badge, items, t, onNavigate, id }) {
  const [selectedId, setSelectedId] = useState(items[0]?.id || '')
  const selected = items.find((item) => item.id === selectedId) || items[0]

  if (!selected) return null

  return (
    <Reveal>
      <section id={id} className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#65D0F4]/15 dark:bg-[#2373F4]/15/70 border border-blue-200/80 dark:border-[#65D0F4]/20 text-[#2373F4] dark:text-[#65D0F4] text-xs font-medium">
              {badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white pt-1">
              {title}
            </h2>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300">
            {items.length}
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-3xl bg-white/75 dark:bg-slate-900/65 backdrop-blur-xl border border-blue-700/20 dark:border-[#65D0F4]/15 p-3 sm:p-4 space-y-1">
            {items.map((treatment, idx) => {
              const active = treatment.id === selected.id
              return (
                <button
                  key={treatment.id}
                  type="button"
                  onClick={() => setSelectedId(treatment.id)}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-medium flex items-center justify-between gap-3 transition-all ${
                    active
                      ? 'bg-gradient-to-r from-[#2373F4] to-[#578EF5] dark:from-[#65D0F4] dark:to-[#F2F7A0] text-white dark:text-slate-950 shadow-sm'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-[#65D0F4]/15/70 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-xs font-semibold w-6 ${
                        active ? 'text-blue-100 dark:text-slate-800' : 'text-[#2373F4] dark:text-[#65D0F4]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{treatment.name}</span>
                  </span>
                  <span className={`text-xs ${active ? 'text-white dark:text-slate-950' : 'text-slate-400'}`}>
                    &rarr;
                  </span>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white/80 dark:bg-slate-900/70 backdrop-blur-xl border border-blue-700/20 dark:border-[#65D0F4]/15 shadow-[0_18px_50px_-15px_rgba(30,58,138,0.18)] p-6 sm:p-9 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2373F4] dark:text-[#65D0F4]">
                  {t.treatmentOverviewLabel}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(selected.hospitalSlug)}
                  className="text-xs font-medium px-3 py-1 rounded-full bg-[#65D0F4]/15 dark:bg-[#2373F4]/15/70 text-[#2373F4] dark:text-[#65D0F4] border border-blue-200/70 dark:border-blue-900/70 hover:border-blue-700 transition-colors"
                >
                  {selected.hospitalName}
                </button>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
                  {selected.name}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selected.summary}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 p-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1">
                <p className="font-semibold text-slate-900 dark:text-white">{t.completeCareTitle}</p>
                <p>{t.completeCareBody}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#visit"
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#2373F4] to-[#578EF5] dark:from-[#65D0F4] dark:to-[#F2F7A0] text-white dark:text-slate-950 text-sm font-medium hover:from-[#578EF5] hover:to-[#65D0F4] transition-all shadow-sm"
                >
                  {t.bookConsultation}
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate(selected.hospitalSlug)}
                  className="px-5 py-2.5 rounded-full bg-white/80 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium hover:border-blue-700 transition-colors"
                >
                  {t.viewHospitalPage}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  )
}

export function TreatmentsPage({ onNavigate, lang = 'en' }) {
  const { t, treatments } = getSiteContent(lang)
  const [viewMode, setViewMode] = useState('all')

  const eyeTreatments = treatments.filter((item) => item.category !== 'dental')
  const dentalTreatments = treatments.filter((item) => item.category === 'dental')

  return (
    <>
      <section className="relative overflow-hidden border-b border-blue-950/10 dark:border-[#65D0F4]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-6">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={() => onNavigate('')}
              className="hover:text-[#2373F4] dark:hover:text-[#65D0F4] transition-colors"
            >
              {t.companyName}
            </button>
            <span>/</span>
            <span className="font-medium text-slate-800 dark:text-slate-200">{t.navTreatments}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#65D0F4]/15 dark:bg-[#2373F4]/15/70 border border-blue-200/80 dark:border-blue-900/70 text-[#2373F4] dark:text-[#65D0F4] text-xs font-medium">
                {t.treatmentsBadge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                {t.treatmentsTitle}
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.treatmentsSubtitle}
              </p>
            </div>

            <div className="inline-flex items-center p-1 rounded-full bg-white/80 dark:bg-slate-900/75 backdrop-blur-md border border-blue-700/20 text-xs font-medium self-start">
              {[
                { key: 'all', label: t.filterAllTreatments },
                { key: 'eye', label: `${t.filterEyeCare} (${eyeTreatments.length})` },
                { key: 'dental', label: `${t.filterDentalCare} (${dentalTreatments.length})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setViewMode(tab.key)}
                  className={`px-3.5 py-1.5 rounded-full transition-colors ${
                    viewMode === tab.key
                      ? 'bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {(viewMode === 'all' || viewMode === 'eye') && (
        <TreatmentGroup
          id="eye-treatments"
          title={t.filterEyeCare}
          badge={t.statCareValue}
          items={eyeTreatments}
          t={t}
          onNavigate={onNavigate}
        />
      )}

      {viewMode === 'all' && (
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="border-t border-blue-900/10 dark:border-[#65D0F4]/10" />
        </div>
      )}

      {(viewMode === 'all' || viewMode === 'dental') && (
        <TreatmentGroup
          id="dental-treatments"
          title={t.filterDentalCare}
          badge="BDS & Implantology"
          items={dentalTreatments}
          t={t}
          onNavigate={onNavigate}
        />
      )}

      <InquirySection lang={lang} />
    </>
  )
}
