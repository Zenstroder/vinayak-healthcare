import { useEffect, useState } from 'react'
import { getSiteContent } from '../data/translations'
import { buildWhatsAppUrl, createAppointment, getRoutingPhone } from '../lib/bookings'

export function QuickBookingCard({ lang = 'en' }) {
  const { t, firms } = getSiteContent(lang)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [firmSlug, setFirmSlug] = useState(firms[1].slug)
  const [serviceKey, setServiceKey] = useState('consultation')
  const [status, setStatus] = useState({ loading: false, submitted: false, error: '', waUrl: '', routedPhone: '' })

  useEffect(() => {
    setStatus({ loading: false, submitted: false, error: '', waUrl: '', routedPhone: '' })
  }, [lang])

  const selectedFirm = firms.find((f) => f.slug === firmSlug) || firms[1]
  const serviceLabel =
    serviceKey === 'consultation'
      ? t.consultationTab
      : serviceKey === 'opticals'
      ? t.opticalsTab
      : t.medicoseTab

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return

    setStatus({ loading: true, submitted: false, error: '', waUrl: '', routedPhone: '' })
    const result = await createAppointment({
      patient_name: name.trim(),
      phone: phone.trim(),
      appointment_type: serviceLabel,
      firm_slug: selectedFirm.slug,
      firm_name: selectedFirm.name,
      consent: true,
    })

    if (!result.ok) {
      setStatus({ loading: false, submitted: false, error: result.error, waUrl: '', routedPhone: '' })
      return
    }

    const routedPhone = getRoutingPhone({ firmSlug: selectedFirm.slug, firms })
    const waUrl = buildWhatsAppUrl(routedPhone, [
      `Quick Booking — ${selectedFirm.name}`,
      `Patient: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service: ${serviceLabel}`,
    ])
    window.open(waUrl, '_blank', 'noopener,noreferrer')
    setStatus({ loading: false, submitted: true, error: '', waUrl, routedPhone })
  }

  return (
    <div className="rounded-3xl bg-white/80 dark:bg-slate-900/75 backdrop-blur-xl border border-blue-700/25 dark:border-[#65D0F4]/20 shadow-[0_20px_55px_-15px_rgba(30,58,138,0.22)] p-6 sm:p-7">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-5">
        <div>
          <p className="text-[11px] uppercase tracking-wider font-semibold text-[#2373F4] dark:text-[#65D0F4]">
            {t.instantScheduling}
          </p>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mt-0.5">
            {t.bookAppointment}
          </h2>
        </div>
        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#65D0F4]/15 dark:bg-[#2373F4]/15/70 text-[#2373F4] dark:text-[#65D0F4] border border-blue-200/70 dark:border-blue-900/70">
          {t.callbackReady}
        </span>
      </div>

      {status.submitted ? (
        <div className="py-8 text-center space-y-3">
          <span className="w-11 h-11 mx-auto rounded-full bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.appointmentRequestedTitle}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xs mx-auto leading-relaxed">
            {t.appointmentRequestedBody
              .replace('{name}', name)
              .replace('{firm}', selectedFirm.name)
              .replace('{service}', serviceLabel)}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {status.waUrl && (
              <a
                href={status.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
              >
                {t.sendOnWhatsApp} ({status.routedPhone})
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                setStatus({ loading: false, submitted: false, error: '', waUrl: '', routedPhone: '' })
                setName('')
                setPhone('')
              }}
              className="px-4 py-1.5 rounded-full text-xs font-medium bg-[#65D0F4]/15 dark:bg-[#2373F4]/15 text-blue-900 dark:text-sky-300 border border-blue-200 dark:border-blue-900"
            >
              {t.bookAnother}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {status.error && (
            <p className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-3 py-2 text-xs text-rose-700 dark:text-rose-200">
              {status.error}
            </p>
          )}

          <div>
            <label htmlFor="quick-firm" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              {t.selectFirmLocation}
            </label>
            <select
              id="quick-firm"
              value={firmSlug}
              onChange={(e) => setFirmSlug(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-700/30 focus:border-[#2373F4]"
            >
              {firms.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { key: 'consultation', label: t.consultationTab },
              { key: 'opticals', label: t.opticalsTab },
              { key: 'medicose', label: t.medicoseTab },
            ].map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setServiceKey(option.key)}
                className={`py-2 px-2 rounded-xl text-[11px] font-medium border transition-colors ${
                  serviceKey === option.key
                    ? 'bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950 border-blue-900'
                    : 'bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <input
            type="text"
            required
            placeholder={t.patientFullName}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-700/30 focus:border-[#2373F4]"
          />

          <input
            type="tel"
            required
            placeholder={t.mobileNumber}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-700/30 focus:border-[#2373F4]"
          />

          <button
            type="submit"
            disabled={status.loading}
            className="w-full py-2.5 px-5 rounded-full bg-gradient-to-r from-[#2373F4] to-[#578EF5] dark:from-[#65D0F4] dark:to-[#F2F7A0] text-white dark:text-slate-950 text-sm font-medium hover:from-[#578EF5] hover:to-[#65D0F4] transition-all shadow-md shadow-blue-800/20 disabled:opacity-60"
          >
            {status.loading ? '...' : t.requestCallbackSlot}
          </button>
        </form>
      )}
    </div>
  )
}
