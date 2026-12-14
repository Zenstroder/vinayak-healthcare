import { useEffect, useMemo, useState } from 'react'
import { getSiteContent } from '../data/translations'
import {
  buildWhatsAppUrl,
  createAppointment,
  createCallbackRequest,
  getRoutingPhone,
} from '../lib/bookings'
import { Reveal } from './Reveal'

const TIME_SLOTS = [
  '09:30 AM – 11:00 AM',
  '11:00 AM – 01:00 PM',
  '01:00 PM – 03:30 PM',
  '04:00 PM – 06:00 PM',
  '06:00 PM – 07:30 PM',
]

export function InquirySection({ activeFirm = null, lang = 'en' }) {
  const { t, firms, specialists } = getSiteContent(lang)
  const defaultFirmSlug = activeFirm?.slug || firms[0].slug

  const [booking, setBooking] = useState({
    name: '',
    phone: '',
    dob: '',
    gender: '',
    language: '',
    appointmentType: '',
    firmSlug: defaultFirmSlug,
    doctor: '',
    date: '',
    time: '',
    message: '',
    consent: true,
  })
  const [bookingStatus, setBookingStatus] = useState({
    loading: false,
    submitted: false,
    error: '',
    waUrl: '',
    routedPhone: '',
  })

  const [callback, setCallback] = useState({
    name: '',
    phone: '',
    firmSlug: defaultFirmSlug,
    language: '',
    consent: true,
  })
  const [callbackStatus, setCallbackStatus] = useState({
    loading: false,
    submitted: false,
    error: '',
    waUrl: '',
    routedPhone: '',
  })

  useEffect(() => {
    setBooking((prev) => ({ ...prev, firmSlug: defaultFirmSlug, doctor: '' }))
    setCallback((prev) => ({ ...prev, firmSlug: defaultFirmSlug }))
    setBookingStatus({ loading: false, submitted: false, error: '', waUrl: '', routedPhone: '' })
    setCallbackStatus({ loading: false, submitted: false, error: '', waUrl: '', routedPhone: '' })
  }, [defaultFirmSlug])

  const selectedFirm = useMemo(
    () => firms.find((f) => f.slug === booking.firmSlug) || firms[0],
    [firms, booking.firmSlug],
  )

  const selectedCallbackFirm = useMemo(
    () => firms.find((f) => f.slug === callback.firmSlug) || firms[0],
    [firms, callback.firmSlug],
  )

  const availableDoctors = useMemo(() => {
    const docs = specialists.filter((doc) => doc.firmSlug === booking.firmSlug)
    if (docs.length === 0) {
      return [
        {
          name: lang === 'hi' ? 'ऑप्टिकल फिटिंग विशेषज्ञ' : 'Optical Fitting Specialist',
          role: selectedFirm.name,
        },
      ]
    }
    return docs
  }, [specialists, booking.firmSlug, lang, selectedFirm.name])

  const handleBookingSubmit = async (e) => {
    e.preventDefault()
    if (!booking.name.trim() || !booking.phone.trim() || !booking.consent) return

    setBookingStatus({ loading: true, submitted: false, error: '', waUrl: '', routedPhone: '' })
    const result = await createAppointment({
      patient_name: booking.name.trim(),
      phone: booking.phone.trim(),
      dob: booking.dob || null,
      gender: booking.gender || null,
      language: booking.language || null,
      appointment_type: booking.appointmentType || 'OPD Consultation',
      firm_slug: selectedFirm.slug,
      firm_name: selectedFirm.name,
      doctor_name: booking.doctor || null,
      preferred_date: booking.date || null,
      preferred_time: booking.time || null,
      message: booking.message.trim() || null,
      consent: booking.consent,
    })

    if (!result.ok) {
      setBookingStatus({ loading: false, submitted: false, error: result.error, waUrl: '', routedPhone: '' })
      return
    }

    const routedPhone = getRoutingPhone({
      firmSlug: selectedFirm.slug,
      doctorName: booking.doctor,
      firms,
      specialists,
    })
    const waUrl = buildWhatsAppUrl(routedPhone, [
      `New Appointment — ${selectedFirm.name}`,
      `Patient: ${booking.name.trim()}`,
      `Phone: ${booking.phone.trim()}`,
      booking.doctor ? `Doctor: ${booking.doctor}` : '',
      booking.appointmentType ? `Type: ${booking.appointmentType}` : '',
      booking.date ? `Date: ${booking.date}` : '',
      booking.time ? `Time: ${booking.time}` : '',
      booking.language ? `Language: ${booking.language}` : '',
      booking.message.trim() ? `Note: ${booking.message.trim()}` : '',
    ])
    window.open(waUrl, '_blank', 'noopener,noreferrer')
    setBookingStatus({ loading: false, submitted: true, error: '', waUrl, routedPhone })
  }

  const handleCallbackSubmit = async (e) => {
    e.preventDefault()
    if (!callback.name.trim() || !callback.phone.trim() || !callback.consent) return

    setCallbackStatus({ loading: true, submitted: false, error: '', waUrl: '', routedPhone: '' })
    const result = await createCallbackRequest({
      patient_name: callback.name.trim(),
      phone: callback.phone.trim(),
      firm_slug: selectedCallbackFirm.slug,
      firm_name: selectedCallbackFirm.name,
      language: callback.language || null,
      consent: callback.consent,
    })

    if (!result.ok) {
      setCallbackStatus({ loading: false, submitted: false, error: result.error, waUrl: '', routedPhone: '' })
      return
    }

    const routedPhone = getRoutingPhone({
      firmSlug: selectedCallbackFirm.slug,
      firms,
      specialists,
    })
    const waUrl = buildWhatsAppUrl(routedPhone, [
      `Callback Request — ${selectedCallbackFirm.name}`,
      `Name: ${callback.name.trim()}`,
      `Phone: ${callback.phone.trim()}`,
      callback.language ? `Language: ${callback.language}` : '',
    ])
    window.open(waUrl, '_blank', 'noopener,noreferrer')
    setCallbackStatus({ loading: false, submitted: true, error: '', waUrl, routedPhone })
  }

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/30 focus:border-[#2373F4] focus:bg-white dark:focus:bg-slate-950 transition-colors'

  return (
    <section id="visit" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-8">
      <Reveal>
        <div className="rounded-3xl bg-white/80 dark:bg-slate-900/70 backdrop-blur-xl border border-blue-700/20 dark:border-[#65D0F4]/20 shadow-[0_18px_50px_-15px_rgba(30,58,138,0.18)] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Self Booking */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h2 className="text-2xl font-semibold text-[#2373F4] dark:text-[#65D0F4] tracking-tight">
                {t.selfBookingTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{t.selfBookingSub}</p>
            </div>

            {bookingStatus.submitted ? (
              <div className="rounded-2xl bg-[#65D0F4]/15 dark:bg-[#2373F4]/15/40 border border-blue-200 dark:border-blue-900/70 p-7 text-center space-y-3">
                <span className="w-11 h-11 mx-auto rounded-full bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {t.appointmentRecordedTitle}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                  {t.appointmentRecordedIntro.replace('{name}', booking.name).replace('{firm}', selectedFirm.name)}{' '}
                  {booking.doctor ? `${t.appointmentRecordedWith.replace('{doctor}', booking.doctor)} ` : ''}
                  {booking.date ? `${t.appointmentRecordedOn.replace('{date}', booking.date)} ` : ''}
                  {booking.time ? `(${booking.time}) ` : ''}
                  {t.appointmentRecordedSuffix}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  {bookingStatus.waUrl && (
                    <a
                      href={bookingStatus.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                    >
                      {t.sendOnWhatsApp} ({bookingStatus.routedPhone})
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setBookingStatus({ loading: false, submitted: false, error: '', waUrl: '', routedPhone: '' })
                      setBooking((prev) => ({
                        ...prev,
                        name: '',
                        phone: '',
                        dob: '',
                        gender: '',
                        language: '',
                        appointmentType: '',
                        doctor: '',
                        date: '',
                        time: '',
                        message: '',
                      }))
                    }}
                    className="px-4 py-2 rounded-full text-xs font-medium bg-white dark:bg-slate-900 border border-blue-300 dark:border-blue-800 text-blue-900 dark:text-sky-300"
                  >
                    {t.bookAnotherAppointment}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-3.5">
                {bookingStatus.error && (
                  <p className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-200">
                    {bookingStatus.error}
                  </p>
                )}

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    placeholder={t.fullNameStar}
                    value={booking.name}
                    onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    required
                    placeholder={t.phoneStar}
                    value={booking.phone}
                    onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <input
                    type="text"
                    required
                    placeholder={t.dobStar}
                    onFocus={(e) => {
                      e.target.type = 'date'
                    }}
                    onBlur={(e) => {
                      if (!e.target.value) e.target.type = 'text'
                    }}
                    value={booking.dob}
                    onChange={(e) => setBooking({ ...booking, dob: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <select
                    required
                    value={booking.gender}
                    onChange={(e) => setBooking({ ...booking, gender: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">{t.genderStar}</option>
                    {t.genders.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  <select
                    required
                    value={booking.language}
                    onChange={(e) => setBooking({ ...booking, language: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">{t.languageStar}</option>
                    {t.languages.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <select
                    required
                    value={booking.appointmentType}
                    onChange={(e) => setBooking({ ...booking, appointmentType: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">{t.appointmentTypeStar}</option>
                    {t.appointmentTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <select
                    required
                    value={booking.firmSlug}
                    onChange={(e) => setBooking({ ...booking, firmSlug: e.target.value, doctor: '' })}
                    className={inputClass}
                  >
                    {firms.map((firm) => (
                      <option key={firm.slug} value={firm.slug}>
                        {firm.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <select
                    required
                    value={booking.doctor}
                    onChange={(e) => setBooking({ ...booking, doctor: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">{t.selectDoctorStar}</option>
                    {availableDoctors.map((doc) => (
                      <option key={doc.name} value={doc.name}>
                        {doc.name} ({doc.role})
                      </option>
                    ))}
                    <option value={t.anySpecialist}>{t.anySpecialist}</option>
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    placeholder={t.preferredDateStar}
                    onFocus={(e) => {
                      e.target.type = 'date'
                    }}
                    onBlur={(e) => {
                      if (!e.target.value) e.target.type = 'text'
                    }}
                    value={booking.date}
                    onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                    className={inputClass}
                  />
                  <select
                    required
                    value={booking.time}
                    onChange={(e) => setBooking({ ...booking, time: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">{t.selectTimeStar}</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <textarea
                  rows={3}
                  placeholder={t.specialRequestsPlaceholder}
                  value={booking.message}
                  onChange={(e) => setBooking({ ...booking, message: e.target.value })}
                  className={inputClass}
                />

                <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={booking.consent}
                    onChange={(e) => setBooking({ ...booking, consent: e.target.checked })}
                    className="mt-0.5 rounded border-slate-300 text-[#2373F4] focus:ring-blue-700"
                  />
                  <span>{t.consentBooking}</span>
                </label>

                <button
                  type="submit"
                  disabled={bookingStatus.loading}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#2373F4] to-[#578EF5] dark:from-[#65D0F4] dark:to-[#F2F7A0] text-white dark:text-slate-950 text-sm font-medium hover:from-[#578EF5] hover:to-[#65D0F4] transition-all shadow-sm shadow-blue-800/20 disabled:opacity-60"
                >
                  {bookingStatus.loading ? '...' : t.confirmAppointment}
                </button>
              </form>
            )}
          </div>

          {/* Right: Get A Call Back */}
          <div className="lg:col-span-5 lg:border-l lg:border-dashed lg:border-slate-200 dark:lg:border-slate-800 lg:pl-10 space-y-5 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-semibold text-[#2373F4] dark:text-[#65D0F4] tracking-tight">
                  {t.getCallbackTitle}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{t.getCallbackSub}</p>
              </div>

              {callbackStatus.submitted ? (
                <div className="rounded-2xl bg-[#65D0F4]/15 dark:bg-[#2373F4]/15/40 border border-blue-200 dark:border-blue-900/70 p-6 text-center space-y-3">
                  <span className="w-10 h-10 mx-auto rounded-full bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {t.callbackRequestedTitle}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t.callbackRequestedBody
                      .replace('{name}', callback.name)
                      .replace('{phone}', callback.phone)
                      .replace('{lang}', callback.language ? ` (${callback.language})` : '')}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {callbackStatus.waUrl && (
                      <a
                        href={callbackStatus.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                      >
                        {t.sendOnWhatsApp} ({callbackStatus.routedPhone})
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setCallbackStatus({ loading: false, submitted: false, error: '', waUrl: '', routedPhone: '' })
                        setCallback((prev) => ({ ...prev, name: '', phone: '', language: '' }))
                      }}
                      className="px-4 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-slate-900 border border-blue-300 dark:border-blue-800 text-blue-900 dark:text-sky-300"
                    >
                      {t.requestAnotherCall}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCallbackSubmit} className="space-y-3.5">
                  {callbackStatus.error && (
                    <p className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-200">
                      {callbackStatus.error}
                    </p>
                  )}

                  <input
                    type="text"
                    required
                    placeholder={t.fullNameStar}
                    value={callback.name}
                    onChange={(e) => setCallback({ ...callback, name: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    required
                    placeholder={t.phoneStar}
                    value={callback.phone}
                    onChange={(e) => setCallback({ ...callback, phone: e.target.value })}
                    className={inputClass}
                  />
                  <select
                    required
                    value={callback.firmSlug}
                    onChange={(e) => setCallback({ ...callback, firmSlug: e.target.value })}
                    className={inputClass}
                  >
                    {firms.map((firm) => (
                      <option key={firm.slug} value={firm.slug}>
                        {firm.name}
                      </option>
                    ))}
                  </select>
                  <select
                    required
                    value={callback.language}
                    onChange={(e) => setCallback({ ...callback, language: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">{t.languageStar}</option>
                    {t.languages.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={callback.consent}
                      onChange={(e) => setCallback({ ...callback, consent: e.target.checked })}
                      className="mt-0.5 rounded border-slate-300 text-[#2373F4] focus:ring-blue-700"
                    />
                    <span>{t.consentCallback}</span>
                  </label>

                  <button
                    type="submit"
                    disabled={callbackStatus.loading}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#2373F4] to-[#578EF5] dark:from-[#65D0F4] dark:to-[#F2F7A0] text-white dark:text-slate-950 text-sm font-medium hover:from-[#578EF5] hover:to-[#65D0F4] transition-all shadow-sm shadow-blue-800/20 disabled:opacity-60"
                  >
                    {callbackStatus.loading ? '...' : t.submitBtn}
                  </button>
                </form>
              )}
            </div>

            <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 p-4 space-y-2.5 text-xs">
              <p className="font-semibold text-slate-900 dark:text-white">
                {activeFirm
                  ? t.directDesk.replace('{name}', firms.find((f) => f.slug === activeFirm.slug)?.name || activeFirm.name)
                  : t.directHelplines}
              </p>
              {(activeFirm ? firms.filter((f) => f.slug === activeFirm.slug) : firms).map((firm) => (
                <div key={firm.slug} className="space-y-0.5">
                  {!activeFirm && (
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{firm.name}</p>
                  )}
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{firm.address}</p>
                  <div className="flex flex-wrap gap-3">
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
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
