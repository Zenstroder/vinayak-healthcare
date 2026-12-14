import { useCallback, useEffect, useMemo, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { getSiteContent } from '../data/translations'

const STATUS_BADGE = {
  pending: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  confirmed: 'bg-blue-100 text-blue-800 dark:bg-sky-950/60 dark:text-sky-300',
  completed: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  cancelled: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
  called: 'bg-blue-100 text-blue-800 dark:bg-sky-950/60 dark:text-sky-300',
  closed: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
}

export function PortalPage({ lang = 'en', onNavigate }) {
  const { t, firms } = getSiteContent(lang)
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [signingIn, setSigningIn] = useState(false)

  const [activeTab, setActiveTab] = useState('appointments')
  const [firmFilter, setFirmFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const [appointments, setAppointments] = useState([])
  const [callbacks, setCallbacks] = useState([])
  const [staffList, setStaffList] = useState([])
  const [liveAlert, setLiveAlert] = useState('')

  const loadData = useCallback(async (user) => {
    if (!supabase || !user) return

    const [{ data: prof }, { data: appts }, { data: cbs }, { data: staff }] = await Promise.all([
      supabase.from('staff_profiles').select('*').eq('id', user.id).maybeSingle(),
      supabase.from('appointments').select('*').order('created_at', { ascending: false }).limit(100),
      supabase.from('callback_requests').select('*').order('created_at', { ascending: false }).limit(100),
      supabase.from('staff_profiles').select('*').order('role', { ascending: true }),
    ])

    setProfile(
      prof || {
        id: user.id,
        email: user.email,
        full_name: user.email?.split('@')[0] || 'Staff Member',
        role: 'owner',
        firm_slug: null,
        doctor_name: null,
      },
    )
    setAppointments(appts || [])
    setCallbacks(cbs || [])
    setStaffList(staff || [])
  }, [])

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false)
      return undefined
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      if (data.session?.user) {
        loadData(data.session.user)
      }
      setAuthLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      if (nextSession?.user) {
        loadData(nextSession.user)
      } else {
        setProfile(null)
        setAppointments([])
        setCallbacks([])
      }
    })

    return () => listener?.subscription?.unsubscribe()
  }, [loadData])

  // Real-time notifications for new appointments & callbacks
  useEffect(() => {
    if (!supabase || !session?.user) return undefined

    const channel = supabase
      .channel('portal-live-requests')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'appointments' },
        (payload) => {
          const row = payload.new
          setAppointments((prev) => [row, ...prev])
          setLiveAlert(`${t.newAppointmentAlert}: ${row.patient_name} (${row.firm_name})`)
          if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
            new Notification('New Appointment Request', {
              body: `${row.patient_name} — ${row.firm_name}`,
            })
          }
        },
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'callback_requests' },
        (payload) => {
          const row = payload.new
          setCallbacks((prev) => [row, ...prev])
          setLiveAlert(`${t.newCallbackAlert}: ${row.patient_name} (${row.phone})`)
          if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
            new Notification('New Callback Request', {
              body: `${row.patient_name} — ${row.phone}`,
            })
          }
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [session, t.newAppointmentAlert, t.newCallbackAlert])

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!supabase) return
    setSigningIn(true)
    setLoginError('')
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    setSigningIn(false)
    if (error) {
      setLoginError(error.message)
    }
  }

  const handleLogout = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
  }

  const enableBrowserNotifications = async () => {
    if (typeof Notification === 'undefined') return
    await Notification.requestPermission()
  }

  const updateAppointmentStatus = async (id, nextStatus) => {
    if (!supabase) return
    const { error } = await supabase.from('appointments').update({ status: nextStatus }).eq('id', id)
    if (!error) {
      setAppointments((prev) => prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)))
    }
  }

  const updateCallbackStatus = async (id, nextStatus) => {
    if (!supabase) return
    const { error } = await supabase.from('callback_requests').update({ status: nextStatus }).eq('id', id)
    if (!error) {
      setCallbacks((prev) => prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)))
    }
  }

  const visibleAppointments = useMemo(() => {
    return appointments.filter((item) => {
      if (profile?.role === 'doctor' && profile.doctor_name) {
        const matchesDoctor =
          item.doctor_name === profile.doctor_name ||
          (item.firm_slug === profile.firm_slug &&
            (!item.doctor_name || item.doctor_name === 'Any Available Specialist'))
        if (!matchesDoctor) return false
      } else if (profile?.role === 'staff' && profile.firm_slug) {
        if (item.firm_slug !== profile.firm_slug) return false
      }
      if (firmFilter !== 'all' && item.firm_slug !== firmFilter) return false
      if (statusFilter !== 'all' && item.status !== statusFilter) return false
      return true
    })
  }, [appointments, profile, firmFilter, statusFilter])

  const visibleCallbacks = useMemo(() => {
    return callbacks.filter((item) => {
      if ((profile?.role === 'staff' || profile?.role === 'doctor') && profile.firm_slug) {
        if (item.firm_slug !== profile.firm_slug) return false
      }
      if (firmFilter !== 'all' && item.firm_slug !== firmFilter) return false
      if (statusFilter !== 'all' && item.status !== statusFilter) return false
      return true
    })
  }, [callbacks, profile, firmFilter, statusFilter])

  if (authLoading) {
    return (
      <section className="max-w-md mx-auto px-5 py-24 text-center text-sm text-slate-500 dark:text-slate-400">
        Loading portal...
      </section>
    )
  }

  if (!session) {
    return (
      <section className="max-w-md mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="rounded-3xl bg-white/85 dark:bg-slate-900/75 backdrop-blur-xl border border-blue-700/20 dark:border-[#65D0F4]/20 shadow-[0_20px_55px_-15px_rgba(30,58,138,0.2)] p-7 sm:p-8 space-y-6">
          <div className="space-y-1.5 text-center">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#65D0F4]/15 dark:bg-[#2373F4]/20 text-[#2373F4] dark:text-[#65D0F4] text-xs font-semibold">
              {t.portalBadge}
            </span>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white pt-1">
              {t.portalLoginTitle}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300">{t.portalLoginSub}</p>
          </div>

          {!isSupabaseConfigured ? (
            <p className="rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 p-4 text-xs text-amber-800 dark:text-amber-200">
              Supabase environment variables are not configured yet.
            </p>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              {loginError && (
                <p className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-200">
                  {loginError}
                </p>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  {t.portalEmailLabel}
                </label>
                <input
                  type="email"
                  required
                  placeholder="doctor@vinayakhealthcare.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-700/30 focus:border-[#2373F4]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  {t.portalPasswordLabel}
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-700/30 focus:border-[#2373F4]"
                />
              </div>

              <button
                type="submit"
                disabled={signingIn}
                className="w-full py-2.5 px-5 rounded-full bg-gradient-to-r from-[#2373F4] to-[#578EF5] dark:from-[#65D0F4] dark:to-[#F2F7A0] text-white dark:text-slate-950 text-sm font-semibold hover:opacity-95 transition-opacity disabled:opacity-60"
              >
                {signingIn ? '...' : t.portalSignInBtn}
              </button>
            </form>
          )}

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => onNavigate('')}
              className="text-xs font-medium text-slate-500 hover:text-[#2373F4] dark:hover:text-[#65D0F4] transition-colors"
            >
              &larr; {t.navOverview}
            </button>
          </div>
        </div>
      </section>
    )
  }

  const pendingCount = visibleAppointments.filter((a) => a.status === 'pending').length

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-8">
      {/* Top Portal Header */}
      <div className="rounded-3xl bg-white/85 dark:bg-slate-900/75 backdrop-blur-xl border border-blue-700/20 dark:border-[#65D0F4]/20 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950">
              {profile?.role || 'staff'}
            </span>
            {pendingCount > 0 && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                {pendingCount} Pending
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {profile?.full_name || session.user.email}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {profile?.doctor_name ||
              (profile?.firm_slug
                ? firms.find((f) => f.slug === profile.firm_slug)?.name
                : t.companyName)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={enableBrowserNotifications}
            className="px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#2373F4]"
          >
            {t.enableNotificationsBtn}
          </button>
          <button
            type="button"
            onClick={() => loadData(session.user)}
            className="px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#2373F4]"
          >
            {t.refreshBtn}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold"
          >
            {t.logoutBtn}
          </button>
        </div>
      </div>

      {/* Live Realtime Alert Banner */}
      {liveAlert && (
        <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 px-5 py-3.5 flex items-center justify-between gap-4 text-sm text-emerald-900 dark:text-emerald-200">
          <span className="font-medium">{liveAlert}</span>
          <button
            type="button"
            onClick={() => setLiveAlert('')}
            className="text-xs font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Tabs & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="inline-flex items-center p-1 rounded-full bg-white/80 dark:bg-slate-900/75 border border-blue-700/20 text-xs font-medium self-start">
          {[
            { key: 'appointments', label: `${t.appointmentsTab} (${visibleAppointments.length})` },
            { key: 'callbacks', label: `${t.callbacksTab} (${visibleCallbacks.length})` },
            ...(profile?.role === 'owner'
              ? [{ key: 'team', label: `${t.teamIdsTab} (${staffList.length})` }]
              : []),
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-1.5 rounded-full transition-colors ${
                activeTab === tab.key
                  ? 'bg-[#2373F4] dark:bg-[#65D0F4] text-white dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab !== 'team' && (
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            {profile?.role === 'owner' && (
              <select
                value={firmFilter}
                onChange={(e) => setFirmFilter(e.target.value)}
                className="px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200"
              >
                <option value="all">{t.filterAllFirms}</option>
                {firms.map((f) => (
                  <option key={f.slug} value={f.slug}>
                    {f.shortName}
                  </option>
                ))}
              </select>
            )}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="called">Called</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        )}
      </div>

      {/* Appointments List */}
      {activeTab === 'appointments' && (
        <div className="grid gap-4">
          {visibleAppointments.length === 0 ? (
            <div className="rounded-3xl bg-white/75 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
              No appointment requests found.
            </div>
          ) : (
            visibleAppointments.map((appt) => (
              <div
                key={appt.id}
                className="rounded-2xl bg-white/85 dark:bg-slate-900/75 border border-blue-700/15 dark:border-sky-300/15 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {appt.patient_name}
                    </h3>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full capitalize ${
                        STATUS_BADGE[appt.status] || STATUS_BADGE.pending
                      }`}
                    >
                      {appt.status}
                    </span>
                    <span className="text-xs font-medium text-[#2373F4] dark:text-[#65D0F4]">
                      {appt.firm_name}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <a href={`tel:${appt.phone}`} className="font-semibold underline">
                      {appt.phone}
                    </a>
                    {appt.doctor_name ? ` • ${appt.doctor_name}` : ''}
                    {appt.appointment_type ? ` • ${appt.appointment_type}` : ''}
                    {appt.preferred_date ? ` • ${appt.preferred_date}` : ''}
                    {appt.preferred_time ? ` (${appt.preferred_time})` : ''}
                  </p>
                  {appt.message && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">Note: {appt.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {['confirmed', 'completed', 'cancelled'].map((nextStatus) => (
                    <button
                      key={nextStatus}
                      type="button"
                      onClick={() => updateAppointmentStatus(appt.id, nextStatus)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:border-[#2373F4] capitalize"
                    >
                      {nextStatus}
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Callbacks List */}
      {activeTab === 'callbacks' && (
        <div className="grid gap-4">
          {visibleCallbacks.length === 0 ? (
            <div className="rounded-3xl bg-white/75 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
              No callback requests found.
            </div>
          ) : (
            visibleCallbacks.map((cb) => (
              <div
                key={cb.id}
                className="rounded-2xl bg-white/85 dark:bg-slate-900/75 border border-blue-700/15 dark:border-sky-300/15 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {cb.patient_name}
                    </h3>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full capitalize ${
                        STATUS_BADGE[cb.status] || STATUS_BADGE.pending
                      }`}
                    >
                      {cb.status}
                    </span>
                    <span className="text-xs font-medium text-[#2373F4] dark:text-[#65D0F4]">
                      {cb.firm_name}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <a href={`tel:${cb.phone}`} className="font-semibold underline">
                      {cb.phone}
                    </a>
                    {cb.language ? ` • ${cb.language}` : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {['called', 'closed'].map((nextStatus) => (
                    <button
                      key={nextStatus}
                      type="button"
                      onClick={() => updateCallbackStatus(cb.id, nextStatus)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:border-[#2373F4] capitalize"
                    >
                      {nextStatus}
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Owner Team IDs Tab */}
      {activeTab === 'team' && profile?.role === 'owner' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {staffList.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl bg-white/85 dark:bg-slate-900/75 border border-blue-700/15 dark:border-sky-300/15 p-5 space-y-1.5"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#65D0F4]/20 text-[#2373F4] dark:text-[#65D0F4]">
                  {member.role}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white pt-1">
                  {member.full_name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">{member.email}</p>
                {member.firm_slug && (
                  <p className="text-[11px] text-slate-500">
                    {firms.find((f) => f.slug === member.firm_slug)?.name || member.firm_slug}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
