import { api, tokenStorage } from '@/shared/lib/api'
import type { AuthCredentials, AuthUser, Session } from '../types'

interface TokenResponse {
  access_token: string
  token_type: string
}

interface MeResponse {
  id: string
  username: string
  full_name: string | null
  role_code: string | null
  role_name: string | null
}

function toAuthUser(me: MeResponse): AuthUser {
  return {
    id: me.id,
    username: me.username,
    fullName: me.full_name,
    roleCode: me.role_code,
    roleName: me.role_name,
  }
}

export const authService = {
  async signIn({ username, password }: AuthCredentials): Promise<Session> {
    const { access_token } = await api.post<TokenResponse>('/api/auth/login', { username, password })
    tokenStorage.set(access_token)
    const me = await api.get<MeResponse>('/api/auth/me')
    return { token: access_token, user: toAuthUser(me) }
  },

  async signUp({ username, password }: AuthCredentials): Promise<Session> {
    const { access_token } = await api.post<TokenResponse>('/api/auth/register', { username, password })
    tokenStorage.set(access_token)
    const me = await api.get<MeResponse>('/api/auth/me')
    return { token: access_token, user: toAuthUser(me) }
  },

  async getSession(): Promise<Session | null> {
    const token = tokenStorage.get()
    if (!token) return null
    try {
      const me = await api.get<MeResponse>('/api/auth/me')
      return { token, user: toAuthUser(me) }
    } catch {
      tokenStorage.clear()
      return null
    }
  },

  signOut(): void {
    tokenStorage.clear()
  },
}
