export interface User {
  id: string
  email: string
  password_hash: string
  role: 'homeowner' | 'contractor' | 'worker' | 'admin'
  created_at: Date
  updated_at: Date
}

export interface ContractorProfile {
  id: string
  user_id: string
  company_name: string
  address: string
  phone: string
  description: string
  services: string[]
  price_range: string
  rating: number
  review_count: number
  verified: boolean
  portfolio_images: string[]
  latitude?: number
  longitude?: number
  created_at: Date
  updated_at: Date
}

export interface WorkerProfile {
  id: string
  user_id: string
  name: string
  skill_type: string
  daily_wage: number
  location: string
  latitude?: number
  longitude?: number
  availability: boolean
  experience: number
  rating: number
  review_count: number
  profile_image: string
  created_at: Date
  updated_at: Date
}

export interface Job {
  id: string
  homeowner_id: string
  title: string
  description: string
  location: string
  latitude?: number
  longitude?: number
  service_type: string
  budget_min: number
  budget_max: number
  status: 'open' | 'in_progress' | 'completed' | 'cancelled'
  created_at: Date
  updated_at: Date
}

export interface Application {
  id: string
  job_id: string
  applicant_id: string
  applicant_type: 'contractor' | 'worker'
  status: 'pending' | 'accepted' | 'rejected'
  message: string
  proposed_price: number
  created_at: Date
  updated_at: Date
}

export interface Rating {
  id: string
  rater_id: string
  ratee_id: string
  job_id: string
  rating: number
  review: string
  created_at: Date
}

export interface Message {
  id: string
  sender_id: string
  receiver_id: string
  application_id: string
  message: string
  created_at: Date
}

export interface AuthRequest extends Request {
  user?: User
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  errors?: string[]
}

export interface JWTPayload {
  userId: string
  email: string
  role: string
  iat: number
  exp: number
}

export interface SearchFilters {
  location?: string
  service_type?: string
  price_min?: number
  price_max?: number
  rating?: number
  availability?: boolean
  radius?: number
}

export interface EmailOptions {
  to: string
  subject: string
  text?: string
  html?: string
}