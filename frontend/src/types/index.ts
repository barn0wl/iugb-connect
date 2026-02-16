// User types
export interface User {
  id: number
  email: string
  full_name: string | null
  is_active: boolean
  is_verified: boolean
  created_at: string
}

export interface UserRegister {
  email: string
  password: string
  full_name?: string
}

export interface UserLogin {
  email: string
  password: string
}

export interface AuthToken {
  access_token: string
  token_type: string
}

// Review types
export interface Teacher {
  id: number
  name: string
  department: string | null
  average_rating: number
  total_reviews: number
  created_at: string
}

export interface Review {
  id: number
  teacher_id: number
  user_id: number
  course_name: string
  rating: number
  comment: string | null
  difficulty: number | null
  would_take_again: boolean | null
  tips: string | null
  created_at: string
  updated_at: string | null
}

export interface CreateReview {
  teacher_id: number
  course_name: string
  rating: number
  comment?: string
  difficulty?: number
  would_take_again?: boolean
  tips?: string
}
