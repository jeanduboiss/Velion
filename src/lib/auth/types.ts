export type UserRole = 'user' | 'admin'

export interface ProfileWithRole {
  id: string
  email: string | null
  full_name: string | null
  role: UserRole
  avatar_url: string | null
  bio: string | null
  website: string | null
  created_at: string
  updated_at: string
  last_sign_in_at?: string | null
}
