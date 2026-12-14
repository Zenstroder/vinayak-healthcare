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
