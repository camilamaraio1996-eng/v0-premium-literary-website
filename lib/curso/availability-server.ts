import { createClient } from '@/lib/supabase/server'
import { getAvailability, type Block } from './slots'

export async function loadAvailability() {
  const supabase = await createClient()
  const [taken, blocked] = await Promise.all([supabase.rpc('meet_taken_slots'), supabase.rpc('meet_blocked')])
  const takenIso = ((taken.data as string[] | null) || []).map(String)
  const blocks = ((blocked.data as Block[] | null) || [])
  return getAvailability(new Date(), takenIso, blocks)
}
