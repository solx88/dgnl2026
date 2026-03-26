import { useEffect, useState } from 'react'
import type { Session } from '../types'
import { authService } from '../services/auth.service'

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    authService.getSession().then((s) => {
      setSession(s)
      setLoading(false)
    })
  }, [])

  return { session, loading, setSession }
}
