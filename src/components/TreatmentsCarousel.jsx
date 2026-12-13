import { useEffect, useMemo, useState } from 'react'
import { getSiteContent } from '../data/translations'
import { Reveal } from './Reveal'

export function TreatmentsCarousel({ lang = 'en', onNavigate }) {
  const { t, treatments } = getSiteContent(lang)
  const [filter, setFilter] = useState('all')
  const [startIndex, setStartIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const items = useMemo(() => {
    if (filter === 'eye') return treatments.filter((item) => item.category !== 'dental')
    if (filter === 'dental') return treatments.filter((item) => item.category === 'dental')
    return treatments
  }, [treatments, filter])

  useEffect(() => {
    setStartIndex(0)
  }, [filter])

  useEffect(() => {
    if (paused || items.length <= 1) return undefined
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % items.length)
    }, 3600)
    return () => clearInterval(timer)
  }, [paused, items.length])

  const visibleCards = useMemo(() => {
    const count = Math.min(3, items.length)
    return Array.from({ length: count }, (_, offset) => items[(startIndex + offset) % items.length])
  }, [items, startIndex])

  const goPrev = () => setStartIndex((prev) => (prev - 1 + items.length) % items.length)
  const goNext = () => setStartIndex((prev) => (prev + 1) % items.length)

  return (
    <Reveal>
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 sm:pt-20 space-y-8"
      >
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2F7A0]/70 dark:bg-[#2373F4]/20 border border-[#F2F7A0] dark:border-[#65D0F4]/30 text-[#143d82] dark:text-[#F2F7A0] text-xs font-semibold">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            {t.treatmentsShowcaseBadge}
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#2373F4] dark:text-[#65D0F4] leading-tight">
            {t.treatmentsShowcaseTitle}
          </h2>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            {[
              { key: 'all', label: t.filterAllTreatments },
              { key: 'eye', label: t.filterEyeCare },
              { key: 'dental', label: t.filterDentalCare },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  filter === tab.key
                    ? 'bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 border-blue-900 dark:border-sky-400'
                    : 'bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Card Sliding Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {visibleCards.map((item) => {
            const isDental = item.category === 'dental'
            return (
              <article
                key={`${filter}-${item.id}`}
                onClick={() => onNavigate('treatments')}
                className="cursor-pointer rounded-3xl bg-white/90 dark:bg-slate-900/75 backdrop-blur-xl border border-blue-700/15 dark:border-[#65D0F4]/15 overflow-hidden shadow-[0_14px_40px_-16px_rgba(30,58,138,0.18)] hover:shadow-[0_18px_48px_-14px_rgba(30,58,138,0.28)] hover:border-blue-700/35 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="h-48 w-full bg-slate-100 dark:bg-slate-950 overflow-hidden">
                    <img
                      src={item.image || '/treatments/cataract-eye.jpg'}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="px-6 pb-6">
                    <div className="-mt-6 mb-3 relative z-10">
                      <span className="w-11 h-11 rounded-full bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 border-4 border-white dark:border-slate-900 flex items-center justify-center shadow-sm">
                        {isDental ? (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                            />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        )}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#2373F4] dark:text-[#65D0F4] leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-2 flex items-center justify-between text-xs font-semibold text-[#2373F4] dark:text-[#65D0F4]">
                  <span>{t.viewTreatmentDetails} &rarr;</span>
                  <span className="text-[10px] font-medium text-slate-400">{item.hospitalName}</span>
                </div>
              </article>
            )
          })}
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous treatments"
            className="w-9 h-9 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#2373F4] dark:hover:border-sky-300 flex items-center justify-center transition-colors text-xs"
          >
            &larr;
          </button>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 px-2">
            {startIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next treatments"
            className="w-9 h-9 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#2373F4] dark:hover:border-sky-300 flex items-center justify-center transition-colors text-xs"
          >
            &rarr;
          </button>
        </div>
      </section>
    </Reveal>
  )
}
