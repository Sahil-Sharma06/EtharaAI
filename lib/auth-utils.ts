import { auth } from '@/auth'
import { NextResponse } from 'next/server'

export async function getSessionOrThrow() {
  const session = await auth()

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  return session
}

export function requireAdmin(role: string | undefined) {
  if (role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  return null
}
