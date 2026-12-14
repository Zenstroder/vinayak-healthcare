import { isSupabaseConfigured, supabase } from './supabase'

export async function createAppointment(payload) {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: true, mode: 'demo' }
  }

  const { error } = await supabase.from('appointments').insert([payload])
  if (error) {
    return { ok: false, error: error.message }
  }

  return { ok: true, mode: 'supabase' }
}

export async function createCallbackRequest(payload) {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: true, mode: 'demo' }
  }

  const { error } = await supabase.from('callback_requests').insert([payload])
  if (error) {
    return { ok: false, error: error.message }
  }

  return { ok: true, mode: 'supabase' }
}

export function getRoutingPhone({ firmSlug, doctorName, firms, specialists = [] }) {
  if (doctorName) {
    const matchedDoc = specialists.find(
      (doc) => doc.name === doctorName || doc.slug === doctorName,
    )
    if (matchedDoc?.phones?.length) {
      return matchedDoc.phones[0]
    }
  }
  const matchedFirm = firms.find((f) => f.slug === firmSlug) || firms[0]
  return matchedFirm?.phones?.[0] || ''
}

export function buildWhatsAppUrl(phone, lines) {
  const digits = String(phone || '').replace(/\D/g, '')
  const withCountry = digits.length === 10 ? `91${digits}` : digits
  const text = lines.filter(Boolean).join('\n')
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(text)}`
}
