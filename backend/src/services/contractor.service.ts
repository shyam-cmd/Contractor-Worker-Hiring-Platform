import { v4 as uuidv4 } from 'uuid'
import pool from '@/config/database'
import { ContractorProfile, ApiResponse, SearchFilters } from '@/types'

export class ContractorService {
  async createContractorProfile(data: {
    user_id: string
    company_name: string
    address: string
    phone: string
    description: string
    services: string[]
    price_range: string
    latitude?: number
    longitude?: number
  }): Promise<ApiResponse<ContractorProfile>> {
    try {
      const result = await pool.query(
        `INSERT INTO contractor_profiles (
          id, user_id, company_name, address, phone, description, 
          services, price_range, latitude, longitude
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
        RETURNING *`,
        [
          uuidv4(),
          data.user_id,
          data.company_name,
          data.address,
          data.phone,
          data.description,
          data.services,
          data.price_range,
          data.latitude,
          data.longitude,
        ]
      )

      return {
        success: true,
        data: result.rows[0],
      }
    } catch (error) {
      console.error('Create contractor profile error:', error)
      return {
        success: false,
        message: 'Failed to create contractor profile',
      }
    }
  }

  async getContractors(filters: SearchFilters = {}): Promise<ContractorProfile[]> {
    try {
      let query = `
        SELECT 
          cp.*,
          u.email,
          AVG(r.rating) as avg_rating,
          COUNT(r.id) as review_count
        FROM contractor_profiles cp
        LEFT JOIN users u ON cp.user_id = u.id
        LEFT JOIN ratings r ON r.ratee_id = cp.user_id
        WHERE cp.verified = true
      `
      
      const params: any[] = []
      let paramCount = 0

      // Add filters
      if (filters.location) {
        paramCount++
        query += ` AND cp.address ILIKE $${paramCount}`
        params.push(`%${filters.location}%`)
      }

      if (filters.service_type) {
        paramCount++
        query += ` AND $${paramCount} = ANY(cp.services)`
        params.push(filters.service_type)
      }

      if (filters.rating) {
        paramCount++
        query += ` AND cp.rating >= $${paramCount}`
        params.push(filters.rating)
      }

      // Add group by and order by
      query += `
        GROUP BY cp.id, u.email
        ORDER BY cp.rating DESC, cp.created_at DESC
      `

      // Add limit for performance
      query += ` LIMIT 50`

      const result = await pool.query(query, params)
      return result.rows
    } catch (error) {
      console.error('Get contractors error:', error)
      return []
    }
  }

  async getContractorById(id: string): Promise<ContractorProfile | null> {
    try {
      const result = await pool.query(
        `SELECT 
          cp.*,
          u.email,
          AVG(r.rating) as avg_rating,
          COUNT(r.id) as review_count
        FROM contractor_profiles cp
        LEFT JOIN users u ON cp.user_id = u.id
        LEFT JOIN ratings r ON r.ratee_id = cp.user_id
        WHERE cp.id = $1
        GROUP BY cp.id, u.email`,
        [id]
      )

      return result.rows[0] || null
    } catch (error) {
      console.error('Get contractor by ID error:', error)
      return null
    }
  }

  async updateContractorProfile(
    id: string,
    userId: string,
    updates: Partial<ContractorProfile>
  ): Promise<ContractorProfile | null> {
    try {
      const fields = Object.keys(updates)
      const values = Object.values(updates)
      
      if (fields.length === 0) {
        return null
      }

      const setClause = fields
        .map((field, index) => `${field} = $${index + 3}`)
        .join(', ')

      const result = await pool.query(
        `UPDATE contractor_profiles 
         SET ${setClause}, updated_at = CURRENT_TIMESTAMP 
         WHERE id = $1 AND user_id = $2 
         RETURNING *`,
        [id, userId, ...values]
      )

      return result.rows[0] || null
    } catch (error) {
      console.error('Update contractor profile error:', error)
      return null
    }
  }

  async getPendingContractors(): Promise<ContractorProfile[]> {
    try {
      const result = await pool.query(
        `SELECT 
          cp.*,
          u.email,
          AVG(r.rating) as avg_rating,
          COUNT(r.id) as review_count
        FROM contractor_profiles cp
        LEFT JOIN users u ON cp.user_id = u.id
        LEFT JOIN ratings r ON r.ratee_id = cp.user_id
        WHERE cp.verified = false
        GROUP BY cp.id, u.email
        ORDER BY cp.created_at DESC`
      )

      return result.rows
    } catch (error) {
      console.error('Get pending contractors error:', error)
      return []
    }
  }

  async approveContractor(id: string): Promise<boolean> {
    try {
      const result = await pool.query(
        'UPDATE contractor_profiles SET verified = true, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING id',
        [id]
      )

      return result.rows.length > 0
    } catch (error) {
      console.error('Approve contractor error:', error)
      return false
    }
  }

  async updateRating(userId: string): Promise<void> {
    try {
      const result = await pool.query(
        'SELECT AVG(rating) as avg_rating, COUNT(*) as review_count FROM ratings WHERE ratee_id = $1',
        [userId]
      )

      const { avg_rating, review_count } = result.rows[0]

      await pool.query(
        'UPDATE contractor_profiles SET rating = $1, review_count = $2, updated_at = CURRENT_TIMESTAMP WHERE user_id = $3',
        [avg_rating || 0, review_count || 0, userId]
      )
    } catch (error) {
      console.error('Update contractor rating error:', error)
    }
  }
}