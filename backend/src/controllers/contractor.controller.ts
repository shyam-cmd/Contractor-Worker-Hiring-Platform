import { Request, Response } from 'express'
import { AuthRequest } from '@/types'
import { ContractorService } from '@/services/contractor.service'
import { requireRole } from '@/middleware/auth'

const contractorService = new ContractorService()

export class ContractorController {
  async getContractors(req: Request, res: Response) {
    try {
      const filters = req.query
      const contractors = await contractorService.getContractors(filters)
      
      res.json({
        success: true,
        data: contractors,
      })
    } catch (error) {
      console.error('Get contractors controller error:', error)
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      })
    }
  }

  async getContractorById(req: Request, res: Response) {
    try {
      const { id } = req.params
      const contractor = await contractorService.getContractorById(id)
      
      if (contractor) {
        res.json({
          success: true,
          data: contractor,
        })
      } else {
        res.status(404).json({
          success: false,
          message: 'Contractor not found',
        })
      }
    } catch (error) {
      console.error('Get contractor by ID controller error:', error)
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      })
    }
  }

  createContractorProfile = [
    requireRole(['contractor']),
    async (req: AuthRequest, res: Response) => {
      try {
        if (!req.user) {
          return res.status(401).json({
            success: false,
            message: 'Authentication required',
          })
        }

        const result = await contractorService.createContractorProfile({
          user_id: req.user.id,
          ...req.body,
        })

        if (result.success) {
          res.status(201).json(result)
        } else {
          res.status(400).json(result)
        }
      } catch (error) {
        console.error('Create contractor profile controller error:', error)
        res.status(500).json({
          success: false,
          message: 'Internal server error',
        })
      }
    },
  ]

  updateContractorProfile = [
    requireRole(['contractor']),
    async (req: AuthRequest, res: Response) => {
      try {
        if (!req.user) {
          return res.status(401).json({
            success: false,
            message: 'Authentication required',
          })
        }

        const { id } = req.params
        const contractor = await contractorService.updateContractorProfile(
          id,
          req.user.id,
          req.body
        )

        if (contractor) {
          res.json({
            success: true,
            data: contractor,
          })
        } else {
          res.status(404).json({
            success: false,
            message: 'Contractor profile not found',
          })
        }
      } catch (error) {
        console.error('Update contractor profile controller error:', error)
        res.status(500).json({
          success: false,
          message: 'Internal server error',
        })
      }
    },
  ]

  // Admin endpoints
  getPendingContractors = [
    requireRole(['admin']),
    async (req: AuthRequest, res: Response) => {
      try {
        const contractors = await contractorService.getPendingContractors()
        
        res.json({
          success: true,
          data: contractors,
        })
      } catch (error) {
        console.error('Get pending contractors controller error:', error)
        res.status(500).json({
          success: false,
          message: 'Internal server error',
        })
      }
    },
  ]

  approveContractor = [
    requireRole(['admin']),
    async (req: AuthRequest, res: Response) => {
      try {
        const { id } = req.params
        const success = await contractorService.approveContractor(id)
        
        if (success) {
          res.json({
            success: true,
            message: 'Contractor approved successfully',
          })
        } else {
          res.status(404).json({
            success: false,
            message: 'Contractor not found',
          })
        }
      } catch (error) {
        console.error('Approve contractor controller error:', error)
        res.status(500).json({
          success: false,
          message: 'Internal server error',
        })
      }
    },
  ]
}