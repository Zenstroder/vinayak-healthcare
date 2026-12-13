import { getSiteContent } from '../data/translations'
import { InquirySection } from '../components/InquirySection'
import { Reveal } from '../components/Reveal'

const DAYS_EN = [
  { label: 'S', open: false },
  { label: 'M', open: true },
  { label: 'T', open: true },
  { label: 'W', open: true },
  { label: 'T', open: true },
  { label: 'F', open: true },
  { label: 'S', open: true },
]

export function DoctorPage({ doctor, onNavigate, lang = 'en' }) {
  const { t, firms, specialists } = getSiteContent(lang)
  const doctorFirm = firms.find((f) => f.slug === doctor.firmSlug) || firms[0]
  const otherDoctors = specialists.filter((d) => d.slug !== doctor.slug)

  return (
    <>
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-8 space-y-10">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <button
            type="button"
            onClick={() => onNavigate('')}
            className="hover:text-[#2373F4] dark:hover:text-[#65D0F4] transition-colors"
          >
            {t.navOverview}
          </button>
          <span>&rarr;</span>
          <button
            type="button"
            onClick={() => onNavigate(doctorFirm.slug)}
            className="hover:text-[#2373F4] dark:hover:text-[#65D0F4] transition-colors"
          >
            {doctorFirm.name}
          </button>
          <span>&rarr;</span>
          <span className="font-medium text-slate-800 dark:text-slate-200">{doctor.name}</span>
        </div>

        {/* Top Doctor Header Row (Circular Portrait Left + Name, Role, Degree & Specialisation Right) */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-3xl bg-[#65D0F4]/15/90 dark:bg-slate-900/80 border border-blue-700/15 dark:border-[#65D0F4]/20 p-5 flex items-center justify-center shadow-sm">
              <div className="w-full h-full rounded-full border-[3px] border-blue-900 dark:border-[#65D0F4] bg-white dark:bg-slate-950 overflow-hidden">
                {doctor.image ? (
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className={doctor.imageClass || 'w-full h-full object-cover object-top'}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#2373F4] to-[#578EF5] flex items-center justify-center text-white font-semibold text-3xl">
                    {doctor.initials}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="space-y-2 border-b border-slate-200/80 dark:border-slate-800 pb-5">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#2373F4] dark:text-[#65D0F4] leading-tight">
                {doctor.name}
              </h1>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 font-medium">
                {doctor.role} &bull; {doctor.firmName}
              </p>
              {doctor.stats?.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-semibold text-rose-700 dark:text-amber-300">
                  {doctor.stats.map((stat) => (
                    <span key={stat.label}>
                      {stat.value} {stat.label}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-rose-700 dark:text-amber-300">
                  {t.degreeLabel}
                </p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                  {doctor.qualifications}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-rose-700 dark:text-amber-300">
                  {t.specialisationLabel}
                </p>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 leading-relaxed">
                  {doctor.specialisation || doctor.education || doctor.role}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Card Row: Hospital Address, Contact Numbers, Visiting Hours */}
        <div className="grid md:grid-cols-3 gap-5 pt-2">
          {/* Address Card */}
          <div className="rounded-3xl bg-white/85 dark:bg-slate-900/75 backdrop-blur-xl border border-blue-700/15 dark:border-[#65D0F4]/15 p-6 space-y-3 shadow-xs">
            <span className="w-9 h-9 rounded-xl bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#2373F4] dark:text-[#65D0F4]">
                {t.hospitalAddressLabel}:
              </h2>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1">
                {doctorFirm.name}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                {doctorFirm.address}
              </p>
            </div>
          </div>

          {/* Contact Numbers Card */}
          <div className="rounded-3xl bg-white/85 dark:bg-slate-900/75 backdrop-blur-xl border border-blue-700/15 dark:border-[#65D0F4]/15 p-6 space-y-3 shadow-xs">
            <span className="w-9 h-9 rounded-xl bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#2373F4] dark:text-[#65D0F4]">
                {t.contactNumbersLabel}:
              </h2>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-2">
                {(doctor.phones || doctorFirm.phones).map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-[#2373F4] dark:hover:text-[#65D0F4] transition-colors"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Visiting / Operating Hours Card */}
          <div className="rounded-3xl bg-white/85 dark:bg-slate-900/75 backdrop-blur-xl border border-blue-700/15 dark:border-[#65D0F4]/15 p-6 space-y-3 shadow-xs">
            <span className="w-9 h-9 rounded-xl bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-[#2373F4] dark:text-[#65D0F4]">
                {t.visitingHoursLabel}:
              </h2>
              {doctor.visitingHours?.length > 0 ? (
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
              ) : (
                <p className="text-xs text-slate-600 dark:text-slate-300">{doctorFirm.hours}</p>
              )}
              <div className="flex items-center gap-1.5 pt-1">
                {DAYS_EN.map((day, idx) => {
                  const isOpen = doctor.openDays ? doctor.openDays[idx] : day.open
                  return (
                    <span
                      key={idx}
                      className={`w-6 h-6 rounded-md text-[11px] font-semibold flex items-center justify-center ${
                        isOpen
                          ? 'bg-[#65D0F4]/15 dark:bg-[#2373F4]/15 text-[#2373F4] dark:text-[#65D0F4] border border-blue-200/80 dark:border-sky-400/20'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-400 line-through'
                      }`}
                    >
                      {day.label}
                    </span>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* About Doctor Section */}
        <Reveal>
          <div className="pt-4 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2373F4] dark:text-[#65D0F4] tracking-tight">
              {t.aboutDoctorPrefix} {doctor.name}
            </h2>
            <div className="space-y-3.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
              {doctor.bio?.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <InquirySection activeFirm={doctorFirm} lang={lang} />

      {/* Other Specialists Switcher */}
      <Reveal>
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-16">
          <div className="rounded-3xl bg-white/75 dark:bg-slate-900/65 backdrop-blur-xl border border-blue-700/15 dark:border-[#65D0F4]/15 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2373F4] dark:text-[#65D0F4]">
                {t.specialistsEyebrow}
              </p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mt-1">
                {t.specialistsTitle}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {otherDoctors.map((other) => (
                <button
                  key={other.slug}
                  type="button"
                  onClick={() => onNavigate('doctor', other.slug)}
                  className="px-4 py-2 rounded-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-[#2373F4] dark:hover:border-sky-300 hover:text-[#2373F4] dark:hover:text-[#65D0F4] transition-colors"
                >
                  {other.name} &rarr;
                </button>
              ))}
            </div>
          </div>
        </section>
      </Reveal>
    </>
  )
}
