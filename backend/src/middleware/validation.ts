import { body, validationResult } from 'express-validator'
import { Request, Response, NextFunction } from 'express'

export const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(err => err.msg),
    })
  }
  next()
}

export const validateRegister = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .isIn(['homeowner', 'contractor', 'worker'])
    .withMessage('Role must be homeowner, contractor, or worker'),
  body('company_name')
    .if(body('role').equals('contractor'))
    .notEmpty()
    .withMessage('Company name is required for contractors'),
  body('name')
    .if(body('role').equals('worker'))
    .notEmpty()
    .withMessage('Name is required for workers'),
  body('skill_type')
    .if(body('role').equals('worker'))
    .notEmpty()
    .withMessage('Skill type is required for workers'),
]

export const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
]

export const validateJob = [
  body('title')
    .notEmpty()
    .withMessage('Job title is required'),
  body('description')
    .notEmpty()
    .withMessage('Job description is required'),
  body('location')
    .notEmpty()
    .withMessage('Job location is required'),
  body('service_type')
    .notEmpty()
    .withMessage('Service type is required'),
  body('budget_min')
    .isNumeric()
    .withMessage('Minimum budget must be a number'),
  body('budget_max')
    .isNumeric()
    .withMessage('Maximum budget must be a number'),
]

export const validateApplication = [
  body('message')
    .notEmpty()
    .withMessage('Application message is required'),
  body('proposed_price')
    .isNumeric()
    .withMessage('Proposed price must be a number'),
]

export const validateRating = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('review')
    .notEmpty()
    .withMessage('Review is required'),
]