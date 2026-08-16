export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  bio: string | null
  avatarUrl: string | null
  timezone: string
  role: 'USER' | 'ADMIN'
  emailVerified: boolean
  createdAt: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresInMs: number
  user: User
}

export interface RegisterPayload {
  email: string
  password: string
  firstName: string
  lastName: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface UpdateProfilePayload {
  firstName?: string
  lastName?: string
  bio?: string
  avatarUrl?: string
  timezone?: string
}

export interface ChangePasswordPayload {
  currentPassword: string
  newPassword: string
}
