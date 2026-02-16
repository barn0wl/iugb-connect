import apiClient from './api'
import { Teacher, Review, CreateReview } from '@/types'

export const reviewService = {
  // Get all teachers
  getTeachers: async (): Promise<Teacher[]> => {
    const response = await apiClient.get<Teacher[]>('/api/v1/reviews/teachers')
    return response.data
  },

  // Get reviews for a specific teacher
  getTeacherReviews: async (teacherId: number): Promise<Review[]> => {
    const response = await apiClient.get<Review[]>(`/api/v1/reviews/teachers/${teacherId}/reviews`)
    return response.data
  },

  // Create a new review
  createReview: async (teacherId: number, reviewData: CreateReview): Promise<Review> => {
    const response = await apiClient.post<Review>(
      `/api/v1/reviews/teachers/${teacherId}/reviews`,
      reviewData
    )
    return response.data
  },
}
