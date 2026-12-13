import { useEffect, useState } from 'react'
import { getSiteContent } from '../data/translations'
import { InquirySection } from '../components/InquirySection'
import { Reveal } from '../components/Reveal'

export function FirmPage({ firm, initialWingId = '', onNavigate, lang = 'en' }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const { t, firms, specialists } = getSiteContent(lang)

  useEffect(() => {
    if (initialWingId) {
      const matched = firm.wings.find((w) => w.id === initialWingId)
      if (matched) {
        setActiveFilter(matched.type)
        return
      }
    }
    setActiveFilter('all')
  }, [firm, initialWingId])

  const hasMedicose = firm.wings.some((w) => w.type === 'medicose')
  const hasOptical = firm.wings.some((w) => w.type === 'optical')

  const visibleWings =
    activeFilter === 'all' ? firm.wings : firm.wings.filter((wing) => wing.type === activeFilter)

  const otherFirms = firms.filter((item) => item.slug !== firm.slug)
  const firmSpecialists = specialists.filter((doc) => doc.firmSlug === firm.slug)

  return (
    <>
      {/* Firm Hero */}
      <section className="relative overflow-hidden border-b border-blue-950/10 dark:border-[#65D0F4]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={() => onNavigate('')}
              className="hover:text-[#2373F4] dark:hover:text-[#65D0F4] transition-colors"
            >
              {t.companyName}
            </button>
            <span>/</span>
            <span className="font-medium text-slate-800 dark:text-slate-200">{firm.name}</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#65D0F4]/15 dark:bg-[#2373F4]/15/70 border border-blue-200/80 dark:border-blue-900/70 text-[#2373F4] dark:text-[#65D0F4] text-xs font-medium">
                {firm.category}
              </span>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                {firm.name}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {firm.description}
              </p>
              <div className="rounded-2xl bg-white/75 dark:bg-slate-900/65 backdrop-blur-md border border-blue-700/20 dark:border-[#65D0F4]/15 p-4 text-sm space-y-1.5 max-w-xl">
                <p className="text-slate-700 dark:text-slate-200">{firm.address}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">{firm.hours}</span>
                  <div className="flex items-center gap-3">
                    {firm.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="font-semibold text-[#2373F4] dark:text-[#65D0F4] hover:underline"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-white/75 dark:bg-slate-900/65 backdrop-blur-xl border border-blue-700/20 dark:border-[#65D0F4]/20 shadow-[0_14px_40px_-14px_rgba(30,58,138,0.18)] p-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2373F4] dark:text-[#65D0F4]">
                {t.coreServices}
              </p>
              <ul className="space-y-2.5">
                {firm.services.map((service) => (
                  <li key={service} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-800 dark:bg-blue-400 shrink-0" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Optical & Medicose Options */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-18 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2373F4] dark:text-[#65D0F4]">
              {hasMedicose && hasOptical ? t.inHouseWingsEyebrow : t.showroomDivisionsEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {hasMedicose && hasOptical
                ? t.dedicatedWingsTitle.replace('{name}', firm.name)
                : t.insideTitle.replace('{name}', firm.name)}
            </h2>
          </div>

          {hasMedicose && hasOptical && (
            <div className="inline-flex items-center p-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs font-medium self-start">
              {[
                { key: 'all', label: t.tabAllWings },
                { key: 'medicose', label: t.tabMedicose },
                { key: 'optical', label: t.tabOpticals },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3.5 py-1.5 rounded-full transition-colors ${
                    activeFilter === tab.key
                      ? 'bg-white dark:bg-[#65D0F4] text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={`grid gap-6 ${visibleWings.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'}`}>
          {visibleWings.map((wing, idx) => {
            const isMedicose = wing.type === 'medicose'
            return (
              <Reveal key={wing.id} delay={idx * 100} className="h-full">
                <article
                  id={wing.id}
                  className="h-full rounded-3xl bg-white/75 dark:bg-slate-900/65 backdrop-blur-xl border border-blue-700/15 dark:border-[#65D0F4]/15 p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:shadow-[0_14px_40px_-14px_rgba(30,58,138,0.2)] transition-all"
                >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white ${
                        isMedicose ? 'bg-[#2373F4]' : 'bg-blue-800'
                      }`}
                    >
                      {isMedicose ? (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3.5 13.5a3.5 3.5 0 107 0 3.5 3.5 0 00-7 0zm10 0a3.5 3.5 0 107 0 3.5 3.5 0 00-7 0zm-3-1h3M2 13.5h1.5m17 0H22"
                          />
                        </svg>
                      )}
                    </span>

                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
                        isMedicose
                          ? 'bg-[#65D0F4]/15 text-[#2373F4] border-blue-200/70 dark:bg-[#2373F4]/15/60 dark:text-[#65D0F4] dark:border-blue-900/70'
                          : 'bg-[#65D0F4]/15 text-[#2373F4] border-blue-200/70 dark:bg-[#2373F4]/15/60 dark:text-[#65D0F4] dark:border-blue-900/70'
                      }`}
                    >
                      {wing.typeLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">
                      {wing.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
                      {wing.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {wing.description}
                  </p>
                </div>

                <ul className="pt-5 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  {wing.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-800 dark:bg-blue-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      {firmSpecialists.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-6 space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2373F4] dark:text-[#65D0F4]">
              {t.specialistsAt.replace('{name}', firm.shortName)}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {t.consultingDoctors}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {firmSpecialists.map((doc) => (
              <div
                key={doc.name}
                onClick={() => onNavigate('doctor', doc.slug)}
                className="cursor-pointer rounded-3xl bg-[#65D0F4]/15/80 dark:bg-slate-900/75 backdrop-blur-xl border border-blue-700/20 dark:border-[#65D0F4]/15 p-5 flex flex-col justify-between gap-5 hover:border-blue-700/40 transition-all"
              >
                <div className="pt-2 flex justify-center">
                  <div className="w-48 h-48 rounded-full border-[3px] border-[#2373F4] dark:border-[#65D0F4] bg-white dark:bg-slate-950 overflow-hidden shadow-sm flex items-center justify-center">
                    {doc.image ? (
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className={doc.imageClass || 'w-full h-full object-cover object-top'}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-50 via-blue-50 to-blue-50 dark:from-slate-900 dark:via-blue-950/60 dark:to-slate-900 flex items-center justify-center">
                        <span className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2373F4] to-[#578EF5] dark:from-[#65D0F4] dark:to-[#F2F7A0] text-white dark:text-slate-950 font-semibold text-2xl flex items-center justify-center shadow-md">
                          {doc.initials}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-white/95 dark:bg-slate-950/90 border border-blue-700/10 dark:border-slate-800 p-4 shadow-xs flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-base font-bold text-[#2373F4] dark:text-[#65D0F4] leading-snug">
                      {doc.name}
                    </h3>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-rose-700 dark:text-amber-300">
                      {doc.role}
                    </p>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 pt-0.5">
                      {doc.qualifications}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onNavigate('doctor', doc.slug)
                    }}
                    aria-label={`${t.viewProfileLabel} — ${doc.name}`}
                    title={t.viewProfileLabel}
                    className="w-9 h-9 rounded-full bg-[#2373F4] dark:bg-[#65D0F4] hover:bg-[#578EF5] dark:hover:bg-[#F2F7A0] text-white dark:text-slate-950 flex items-center justify-center shrink-0 transition-colors"
                  >
                    <span className="text-sm leading-none">&rarr;</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <InquirySection activeFirm={firm} lang={lang} />

      {/* Other Firms Switcher */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-16">
        <div className="rounded-3xl bg-white/70 dark:bg-slate-900/65 backdrop-blur-xl border border-blue-700/15 dark:border-[#65D0F4]/15 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2373F4] dark:text-[#65D0F4]">
              {t.companyName}
            </p>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mt-1">
              {t.exploreOtherFirms}
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {otherFirms.map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onNavigate(other.slug)}
                className="px-4 py-2 rounded-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-[#2373F4] dark:hover:border-blue-700 hover:text-[#2373F4] dark:hover:text-[#65D0F4] transition-colors"
              >
                {other.name} &rarr;
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
