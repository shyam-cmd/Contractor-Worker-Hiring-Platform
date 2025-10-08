import axios, { AxiosInstance, AxiosResponse } from 'axios'
import Cookies from 'js-cookie'
import { AuthResponse, User, ContractorProfile, WorkerProfile, Job, Application, Rating, SearchFilters } from '@/types'

class ApiService {
  private api: AxiosInstance

  constructor() {
    this.api = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = Cookies.get('auth_token')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => {
        return Promise.reject(error)
      }
    )

    // Response interceptor to handle auth errors
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          Cookies.remove('auth_token')
          Cookies.remove('refresh_token')
          if (typeof window !== 'undefined') {
            window.location.href = '/login'
          }
        }
        return Promise.reject(error)
      }
    )
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.api.post('/auth/login', { email, password })
    return response.data.data
  }

  async register(userData: {
    email: string
    password: string
    role: string
    company_name?: string
    name?: string
    skill_type?: string
  }): Promise<AuthResponse> {
    const response = await this.api.post('/auth/register', userData)
    return response.data.data
  }

  async logout(): Promise<void> {
    await this.api.post('/auth/logout')
    Cookies.remove('auth_token')
    Cookies.remove('refresh_token')
  }

  // User endpoints
  async getCurrentUser(): Promise<User> {
    const response = await this.api.get('/users/me')
    return response.data.data
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await this.api.put('/users/profile', data)
    return response.data.data
  }

  // Contractor endpoints
  async getContractors(filters?: SearchFilters): Promise<ContractorProfile[]> {
    const response = await this.api.get('/contractors', { params: filters })
    return response.data.data
  }

  async getContractor(id: string): Promise<ContractorProfile> {
    const response = await this.api.get(`/contractors/${id}`)
    return response.data.data
  }

  async createContractorProfile(data: Partial<ContractorProfile>): Promise<ContractorProfile> {
    const response = await this.api.post('/contractors', data)
    return response.data.data
  }

  async updateContractorProfile(id: string, data: Partial<ContractorProfile>): Promise<ContractorProfile> {
    const response = await this.api.put(`/contractors/${id}`, data)
    return response.data.data
  }

  // Worker endpoints
  async getWorkers(filters?: SearchFilters): Promise<WorkerProfile[]> {
    const response = await this.api.get('/workers', { params: filters })
    return response.data.data
  }

  async getWorker(id: string): Promise<WorkerProfile> {
    const response = await this.api.get(`/workers/${id}`)
    return response.data.data
  }

  async createWorkerProfile(data: Partial<WorkerProfile>): Promise<WorkerProfile> {
    const response = await this.api.post('/workers', data)
    return response.data.data
  }

  async updateWorkerProfile(id: string, data: Partial<WorkerProfile>): Promise<WorkerProfile> {
    const response = await this.api.put(`/workers/${id}`, data)
    return response.data.data
  }

  // Job endpoints
  async getJobs(filters?: { status?: string; homeowner_id?: string }): Promise<Job[]> {
    const response = await this.api.get('/jobs', { params: filters })
    return response.data.data
  }

  async getJob(id: string): Promise<Job> {
    const response = await this.api.get(`/jobs/${id}`)
    return response.data.data
  }

  async createJob(data: Partial<Job>): Promise<Job> {
    const response = await this.api.post('/jobs', data)
    return response.data.data
  }

  async updateJob(id: string, data: Partial<Job>): Promise<Job> {
    const response = await this.api.put(`/jobs/${id}`, data)
    return response.data.data
  }

  async deleteJob(id: string): Promise<void> {
    await this.api.delete(`/jobs/${id}`)
  }

  // Application endpoints
  async applyToJob(jobId: string, data: { message: string; proposed_price: number }): Promise<Application> {
    const response = await this.api.post(`/jobs/${jobId}/apply`, data)
    return response.data.data
  }

  async getApplications(filters?: { job_id?: string; applicant_id?: string }): Promise<Application[]> {
    const response = await this.api.get('/applications', { params: filters })
    return response.data.data
  }

  async updateApplicationStatus(id: string, status: string): Promise<Application> {
    const response = await this.api.put(`/applications/${id}/status`, { status })
    return response.data.data
  }

  // Rating endpoints
  async createRating(data: {
    ratee_id: string
    job_id: string
    rating: number
    review: string
  }): Promise<Rating> {
    const response = await this.api.post('/ratings', data)
    return response.data.data
  }

  async getRatings(userId: string): Promise<Rating[]> {
    const response = await this.api.get(`/ratings/user/${userId}`)
    return response.data.data
  }

  // Admin endpoints
  async getPendingContractors(): Promise<ContractorProfile[]> {
    const response = await this.api.get('/admin/pending-contractors')
    return response.data.data
  }

  async approveContractor(id: string): Promise<void> {
    await this.api.put(`/admin/contractors/${id}/approve`)
  }

  async getPlatformStats(): Promise<{
    total_users: number
    total_contractors: number
    total_workers: number
    total_jobs: number
    pending_approvals: number
  }> {
    const response = await this.api.get('/admin/stats')
    return response.data.data
  }
}

export const apiService = new ApiService()
export default apiService