import { Request, Response, NextFunction } from 'express'
import { verifyToken } from '@/config/jwt'
import { AuthRequest } from '@/types'

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token required',
    })
  }

  try {
    const decoded = verifyToken(token)
    req.user = {
      id: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    } as any
    next()
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: 'Invalid or expired token',
    })
  }
}

export const requireRole = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required',
      })
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions',
      })
    }

    next()
  }
}