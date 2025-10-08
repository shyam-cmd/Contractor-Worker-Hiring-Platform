import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import pool from '@/config/database'
import { generateTokens } from '@/config/jwt'
import { User, ApiResponse } from '@/types'

export class AuthService {
  async register(userData: {
    email: string
    password: string
    role: string
    company_name?: string
    name?: string
    skill_type?: string
  }): Promise<ApiResponse<{ user: User; token: string; refresh_token: string }>> {
    const client = await pool.connect()
    
    try {
      await client.query('BEGIN')

      // Check if user already exists
      const existingUser = await client.query(
        'SELECT id FROM users WHERE email = $1',
        [userData.email]
      )

      if (existingUser.rows.length > 0) {
        await client.query('ROLLBACK')
        return {
          success: false,
          message: 'User with this email already exists',
        }
      }

      // Hash password
      const saltRounds = 12
      const passwordHash = await bcrypt.hash(userData.password, saltRounds)

      // Create user
      const userId = uuidv4()
      const userResult = await client.query(
        'INSERT INTO users (id, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id, email, role, created_at, updated_at',
        [userId, userData.email, passwordHash, userData.role]
      )

      const user = userResult.rows[0]

      // Create profile based on role
      if (userData.role === 'contractor' && userData.company_name) {
        await client.query(
          'INSERT INTO contractor_profiles (id, user_id, company_name, verified) VALUES ($1, $2, $3, $4)',
          [uuidv4(), userId, userData.company_name, false]
        )
      } else if (userData.role === 'worker' && userData.name && userData.skill_type) {
        await client.query(
          'INSERT INTO worker_profiles (id, user_id, name, skill_type, availability) VALUES ($1, $2, $3, $4, $5)',
          [uuidv4(), userId, userData.name, userData.skill_type, true]
        )
      }

      await client.query('COMMIT')

      // Generate tokens
      const tokens = generateTokens({
        userId: user.id,
        email: user.email,
        role: user.role,
      })

      return {
        success: true,
        data: {
          user,
          token: tokens.accessToken,
          refresh_token: tokens.refreshToken,
        },
      }
    } catch (error) {
      await client.query('ROLLBACK')
      console.error('Registration error:', error)
      return {
        success: false,
        message: 'Registration failed',
      }
    } finally {
      client.release()
    }
  }

  async login(email: string, password: string): Promise<ApiResponse<{ user: User; token: string; refresh_token: string }>> {
    try {
      // Find user
      const userResult = await pool.query(
        'SELECT id, email, password_hash, role, created_at, updated_at FROM users WHERE email = $1',
        [email]
      )

      if (userResult.rows.length === 0) {
        return {
          success: false,
          message: 'Invalid email or password',
        }
      }

      const user = userResult.rows[0]

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, user.password_hash)
      if (!isPasswordValid) {
        return {
          success: false,
          message: 'Invalid email or password',
        }
      }

      // Generate tokens
      const tokens = generateTokens({
        userId: user.id,
        email: user.email,
        role: user.role,
      })

      // Remove password hash from response
      const { password_hash, ...userWithoutPassword } = user

      return {
        success: true,
        data: {
          user: userWithoutPassword as User,
          token: tokens.accessToken,
          refresh_token: tokens.refreshToken,
        },
      }
    } catch (error) {
      console.error('Login error:', error)
      return {
        success: false,
        message: 'Login failed',
      }
    }
  }

  async getUserById(userId: string): Promise<User | null> {
    try {
      const result = await pool.query(
        'SELECT id, email, role, created_at, updated_at FROM users WHERE id = $1',
        [userId]
      )
      
      return result.rows[0] || null
    } catch (error) {
      console.error('Get user error:', error)
      return null
    }
  }

  async updateUser(userId: string, updates: Partial<User>): Promise<User | null> {
    try {
      const fields = Object.keys(updates)
      const values = Object.values(updates)
      
      if (fields.length === 0) {
        return null
      }

      const setClause = fields
        .map((field, index) => `${field} = $${index + 2}`)
        .join(', ')

      const result = await pool.query(
        `UPDATE users SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING id, email, role, created_at, updated_at`,
        [userId, ...values]
      )

      return result.rows[0] || null
    } catch (error) {
      console.error('Update user error:', error)
      return null
    }
  }
}