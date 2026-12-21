import { NextResponse } from 'next/server'
import { loadAvailability } from '@/lib/curso/availability-server'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    return NextResponse.json({ days: await loadAvailability() })
  } catch {
    return NextResponse.json({ days: [], error: true }, { status: 500 })
  }
}
