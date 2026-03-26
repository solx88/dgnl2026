import { api } from '@/shared/lib/api'
import type { UserProfile } from '../types'

interface ProfileResponse {
  id: string
  full_name: string | null
  avatar_url: string | null
  role_code: string | null
}

export const profileService = {
  async getProfile(uid: string): Promise<UserProfile | null> {
    try {
      const data = await api.get<ProfileResponse>(`/api/users/${uid}/profile`)
      return {
        id: data.id,
        fullName: data.full_name ?? 'Unknown',
        roleCode: data.role_code ?? 'unknown',
      }
    } catch {
      return null
    }
  },
}
