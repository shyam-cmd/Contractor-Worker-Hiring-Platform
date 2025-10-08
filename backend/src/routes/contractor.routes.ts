import { Router } from 'express'
import { ContractorController } from '@/controllers/contractor.controller'
import { authenticateToken } from '@/middleware/auth'

const router = Router()
const contractorController = new ContractorController()

router.get('/', contractorController.getContractors)
router.get('/:id', contractorController.getContractorById)
router.post('/', authenticateToken, contractorController.createContractorProfile)
router.put('/:id', authenticateToken, contractorController.updateContractorProfile)

// Admin routes
router.get('/admin/pending', authenticateToken, contractorController.getPendingContractors)
router.put('/admin/:id/approve', authenticateToken, contractorController.approveContractor)

export default router