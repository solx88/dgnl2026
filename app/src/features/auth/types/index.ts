export interface AuthUser {
  id: string
  username: string
  fullName: string | null
  roleCode: string | null
  roleName: string | null
}

export interface Session {
  token: string
  user: AuthUser
}

export interface AuthCredentials {
  username: string
  password: string
}
