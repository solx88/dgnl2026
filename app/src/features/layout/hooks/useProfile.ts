import { useEffect, useState } from 'react'
import type { UserProfile } from '../types'
import { profileService } from '../services/profile.service'

export function useProfile(uid: string | undefined) {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!uid) {
      setLoading(false)
      return
    }

    profileService.getProfile(uid).then((data) => {
      setProfile(data)
      setLoading(false)
    })
  }, [uid])

  return { profile, loading }
}
