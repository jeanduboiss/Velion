export type UserRole = 'user' | 'admin'

export interface ProfileWithRole {
  id: string
  email: string | null
  full_name: string | null
  role: UserRole
  is_client: boolean
  avatar_url: string | null
  bio: string | null
  website: string | null
  company: string | null
  job_title: string | null
  email_notifications: boolean
  created_at: string
  updated_at: string
  last_sign_in_at?: string | null
  onboarding_completed: boolean
}
