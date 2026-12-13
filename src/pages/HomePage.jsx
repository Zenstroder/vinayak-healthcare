import { useState } from 'react'
import { getSiteContent } from '../data/translations'
import { HeroSection } from '../components/HeroSection'
import { InquirySection } from '../components/InquirySection'
import { TreatmentsCarousel } from '../components/TreatmentsCarousel'
import { Reveal } from '../components/Reveal'

export function HomePage({ onNavigate, lang = 'en' }) {
  const [firmFilter, setFirmFilter] = useState('all')
  const { t, firms, specialists, stories } = getSiteContent(lang)

  const filteredFirms =
    firmFilter === 'all' ? firms : firms.filter((firm) => firm.groupType === firmFilter)

  return (
    <>
      <HeroSection lang={lang} onNavigate={onNavigate} />

      {/* Our 3 Firms */}
      <section id="firms" className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-18 pb-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {t.ourCentersTitle}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm">
              {t.ourCentersSubtitle}
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-full bg-white/75 dark:bg-slate-900/75 backdrop-blur-md border border-blue-700/20 text-xs font-medium self-start shrink-0">
            {[
              { key: 'all', label: t.filterAllFirms },
              { key: 'hospital', label: t.filterHospitals },
              { key: 'optical', label: t.filterShowroom },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFirmFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-full transition-colors ${
                  firmFilter === tab.key
                    ? 'bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid gap-6 ${
            filteredFirms.length === 1
              ? 'max-w-xl'
              : filteredFirms.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-3'
          }`}
        >
          {filteredFirms.map((firm) => (
            <Reveal key={firm.slug} className="h-full">
              <article className="h-full rounded-3xl bg-white/80 dark:bg-slate-900/70 backdrop-blur-xl border border-blue-700/15 dark:border-[#65D0F4]/15 p-6 flex flex-col justify-between gap-5 hover:shadow-[0_16px_44px_-14px_rgba(30,58,138,0.2)] hover:border-blue-700/35 transition-all">
                <div className="space-y-3.5">
                  <span className="inline-block text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#65D0F4]/15 dark:bg-[#2373F4]/15/60 text-[#2373F4] dark:text-[#65D0F4] border border-blue-200/70 dark:border-blue-900/70">
                    {firm.category}
                  </span>

                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white tracking-tight">
                      {firm.name}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {firm.tagline}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {firm.wings.map((wing) => (
                      <button
                        key={wing.id}
                        type="button"
                        onClick={() => onNavigate(firm.slug, wing.id)}
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-slate-100/90 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#65D0F4]/15 dark:hover:bg-sky-950/60 hover:text-[#2373F4] dark:hover:text-[#65D0F4] transition-colors"
                      >
                        {wing.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <span>{firm.hours}</span>
                    {firm.phones[0] && (
                      <a
                        href={`tel:${firm.phones[0]}`}
                        className="font-semibold text-[#2373F4] dark:text-[#65D0F4] hover:underline"
                      >
                        {firm.phones[0]}
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(firm.slug)}
                    className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#2373F4] to-[#578EF5] dark:from-[#65D0F4] dark:to-[#F2F7A0] text-white dark:text-slate-950 text-sm font-medium hover:from-[#578EF5] hover:to-[#65D0F4] transition-all flex items-center justify-center gap-2 shadow-sm shadow-blue-800/15"
                  >
                    <span>
                      {t.openPrefix} {firm.shortName}
                    </span>
                    <span>&rarr;</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Meet Our Specialists */}
      <section id="specialists" className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-7">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {t.specialistsTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">{t.specialistsSubtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {specialists.map((doc, idx) => (
            <Reveal key={doc.name} delay={idx * 80} className="h-full">
              <article
                onClick={() => onNavigate('doctor', doc.slug)}
                className="h-full cursor-pointer rounded-3xl bg-[#65D0F4]/15/80 dark:bg-slate-900/75 backdrop-blur-xl border border-blue-700/20 dark:border-[#65D0F4]/15 p-5 flex flex-col justify-between gap-5 hover:shadow-[0_18px_48px_-14px_rgba(30,58,138,0.24)] hover:border-blue-700/40 transition-all"
              >
                <div className="pt-2 flex justify-center">
                  <div className="w-48 h-48 sm:w-52 sm:h-52 rounded-full border-[3px] border-[#2373F4] dark:border-[#65D0F4] bg-white dark:bg-slate-950 overflow-hidden shadow-sm flex items-center justify-center">
                    {doc.image ? (
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className={doc.imageClass || 'w-full h-full object-cover object-top'}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-50 via-blue-50 to-blue-50 dark:from-slate-900 dark:via-sky-950/60 dark:to-slate-900 flex items-center justify-center">
                        <span className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2373F4] to-[#578EF5] text-white font-semibold text-2xl flex items-center justify-center shadow-md">
                          {doc.initials}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-white/95 dark:bg-slate-950/90 border border-blue-700/10 dark:border-slate-800 p-4 sm:p-5 shadow-xs flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#2373F4] dark:text-[#65D0F4] leading-snug">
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
                    className="w-9 h-9 rounded-full bg-[#2373F4] dark:bg-[#65D0F4] hover:bg-[#578EF5] dark:hover:bg-[#F2F7A0] text-white dark:text-slate-950 flex items-center justify-center shrink-0 transition-colors shadow-xs"
                  >
                    <span className="text-sm leading-none">&rarr;</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Patient Experiences */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-18 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
          {t.storiesTitle}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((story, idx) => (
            <Reveal key={story.firm} delay={idx * 80} className="h-full">
              <blockquote className="h-full rounded-3xl bg-white/75 dark:bg-slate-900/65 backdrop-blur-xl border border-blue-700/15 dark:border-[#65D0F4]/15 p-6 flex flex-col justify-between space-y-4">
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  &ldquo;{story.quote}&rdquo;
                </p>
                <footer className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">{story.firm}</p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </section>

      <TreatmentsCarousel lang={lang} onNavigate={onNavigate} />

      <InquirySection lang={lang} />
    </>
  )
}
