import { useEffect } from 'react'

export function DoctorModal({ doctor, t, onClose, onNavigate }) {
  useEffect(() => {
    if (!doctor) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [doctor, onClose])

  if (!doctor) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={doctor.name}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-blue-900/15 dark:border-[#65D0F4]/20 shadow-2xl p-6 sm:p-8 space-y-6"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeModalLabel}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors text-sm font-semibold"
        >
          &times;
        </button>

        {/* Doctor Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 pr-8">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-[3px] border-blue-900 dark:border-[#65D0F4] bg-white dark:bg-slate-950 overflow-hidden shrink-0 shadow-sm mx-auto sm:mx-0">
            {doctor.image ? (
              <img
                src={doctor.image}
                alt={doctor.name}
                className={doctor.imageClass || 'w-full h-full object-cover object-top'}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#2373F4] to-[#578EF5] flex items-center justify-center text-white font-semibold text-2xl">
                {doctor.initials}
              </div>
            )}
          </div>

          <div className="space-y-1.5 text-center sm:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2373F4] dark:text-[#65D0F4]">
              {t.aboutSpecialist}
            </p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
              {doctor.name}
            </h3>
            <p className="text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-amber-300">
              {doctor.role}
            </p>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {doctor.qualifications}
            </p>
            <button
              type="button"
              onClick={() => {
                onClose()
                onNavigate(doctor.firmSlug)
              }}
              className="text-xs font-medium text-[#2373F4] dark:text-[#65D0F4] hover:underline pt-0.5 inline-block"
            >
              {doctor.firmName} &rarr;
            </button>
          </div>
        </div>

        {/* Career Highlights / Stats */}
        {doctor.stats?.length > 0 && (
          <div className={`grid gap-3 ${doctor.stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
            {doctor.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-[#65D0F4]/15/80 dark:bg-[#2373F4]/15/50 border border-blue-200/80 dark:border-sky-400/20 px-4 py-3 text-center"
              >
                <p className="text-base sm:text-lg font-bold text-[#2373F4] dark:text-[#65D0F4]">
                  {stat.value}
                </p>
                <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Polished Biography */}
        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-5">
          {doctor.bio?.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Education & Visiting Hours */}
        {(doctor.education || doctor.visitingHours?.length > 0) && (
          <div className="grid sm:grid-cols-2 gap-4 pt-1">
            {doctor.education && (
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-4 space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2373F4] dark:text-[#65D0F4]">
                  {t.educationLabel}
                </p>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                  {doctor.education}
                </p>
              </div>
            )}

            {doctor.visitingHours?.length > 0 && (
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-4 space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2373F4] dark:text-[#65D0F4]">
                  {t.visitingHoursLabel}
                </p>
                <div className="space-y-1 text-xs">
                  {doctor.visitingHours.map((slot) => (
                    <div key={slot.days} className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-slate-800 dark:text-slate-200 shrink-0">
                        {slot.days}:
                      </span>
                      <span className="text-slate-600 dark:text-slate-300 text-right">{slot.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {t.closeModalLabel}
          </button>
          <a
            href="#visit"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-[#2373F4] to-[#578EF5] dark:from-[#65D0F4] dark:to-[#F2F7A0] text-white dark:text-slate-950 text-xs font-semibold hover:opacity-95 transition-opacity"
          >
            {t.consultBtn}
          </a>
        </div>
      </div>
    </div>
  )
}
