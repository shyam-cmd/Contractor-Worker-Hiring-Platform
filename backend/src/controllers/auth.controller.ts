import { Request, Response } from 'express'
import { AuthRequest } from '@/types'
import { AuthService } from '@/services/auth.service'
import { validateRegister, validateLogin, handleValidationErrors } from '@/middleware/validation'

const authService = new AuthService()

export class AuthController {
  register = [
    ...validateRegister,
    handleValidationErrors,
    async (req: Request, res: Response) => {
      try {
        const result = await authService.register(req.body)
        
        if (result.success) {
          res.status(201).json(result)
        } else {
          res.status(400).json(result)
        }
      } catch (error) {
        console.error('Register controller error:', error)
        res.status(500).json({
          success: false,
          message: 'Internal server error',
        })
      }
    },
  ]

  login = [
    ...validateLogin,
    handleValidationErrors,
    async (req: Request, res: Response) => {
      try {
        const { email, password } = req.body
        const result = await authService.login(email, password)
        
        if (result.success) {
          res.json(result)
        } else {
          res.status(401).json(result)
        }
      } catch (error) {
        console.error('Login controller error:', error)
        res.status(500).json({
          success: false,
          message: 'Internal server error',
        })
      }
    },
  ]

  async logout(req: AuthRequest, res: Response) {
    try {
      // In a real application, you might want to blacklist the token
      // For now, we'll just return a success message
      res.json({
        success: true,
        message: 'Logged out successfully',
      })
    } catch (error) {
      console.error('Logout controller error:', error)
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      })
    }
  }

  async getCurrentUser(req: AuthRequest, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required',
        })
      }

      const user = await authService.getUserById(req.user.id)
      
      if (user) {
        res.json({
          success: true,
          data: user,
        })
      } else {
        res.status(404).json({
          success: false,
          message: 'User not found',
        })
      }
    } catch (error) {
      console.error('Get current user controller error:', error)
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      })
    }
  }

  async updateProfile(req: AuthRequest, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required',
        })
      }

      const user = await authService.updateUser(req.user.id, req.body)
      
      if (user) {
        res.json({
          success: true,
          data: user,
        })
      } else {
        res.status(400).json({
          success: false,
          message: 'Failed to update profile',
        })
      }
    } catch (error) {
      console.error('Update profile controller error:', error)
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      })
    }
  }
}