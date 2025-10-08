# Contractor Platform - Project Outline

## Project Structure
```
/mnt/okcomputer/output/
├── frontend/                 # Next.js frontend application
│   ├── src/
│   │   ├── app/             # App Router structure
│   │   │   ├── (auth)/      # Authentication pages
│   │   │   ├── (main)/      # Main application pages
│   │   │   └── admin/       # Admin dashboard
│   │   ├── components/      # Reusable components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utilities and config
│   │   ├── services/       # API services
│   │   └── types/          # TypeScript types
│   ├── public/             # Static assets
│   ├── package.json
│   └── next.config.js
├── backend/                  # Express.js API
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Express middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript types
│   ├── migrations/         # Database migrations
│   ├── seeds/             # Sample data
│   ├── package.json
│   └── server.ts
├── database/               # Database setup
│   ├── init.sql           # Database initialization
│   └── seed-data.sql      # Sample data
├── docker-compose.yml     # Local development setup
├── .env.example          # Environment variables template
├── .github/              # GitHub Actions
│   └── workflows/
│       └── ci-cd.yml
└── README.md             # Project documentation
```

## Frontend Pages & Components

### 1. Landing Page (index.tsx)
- Hero section with platform introduction
- Featured contractors preview
- Search functionality with location input
- Service category grid
- Call-to-action buttons for different user roles

### 2. Authentication Pages
- **Login Page**: Email/password with role selection
- **Register Page**: Multi-step form for different user types
- **Password Reset**: Basic email-based reset

### 3. Main Application Pages
- **Search Results**: Contractor/worker listings with filters
- **Profile Details**: Detailed view of contractor/worker profiles
- **Job Posting**: Form to create new job requirements
- **Job Management**: Dashboard for posted jobs and applications
- **Messages**: Basic communication interface
- **User Profile**: Account settings and profile management

### 4. Admin Dashboard
- **Dashboard Home**: Platform statistics and pending approvals
- **User Management**: List of all users with actions
- **Contractor Approvals**: Review and approve contractor profiles
- **Platform Settings**: Manage categories and settings

## Backend API Endpoints

### Authentication Routes (/api/auth)
- `POST /register` - User registration
- `POST /login` - User login
- `POST /logout` - User logout
- `POST /refresh` - Refresh JWT token
- `POST /reset-password` - Password reset

### User Routes (/api/users)
- `GET /profile` - Get user profile
- `PUT /profile` - Update user profile
- `GET /contractors` - List contractors with filters
- `GET /contractors/:id` - Get contractor details
- `GET /workers` - List workers with filters
- `GET /workers/:id` - Get worker details

### Job Routes (/api/jobs)
- `POST /` - Create new job posting
- `GET /` - List jobs (with filters)
- `GET /:id` - Get job details
- `PUT /:id` - Update job posting
- `DELETE /:id` - Delete job posting
- `POST /:id/apply` - Apply to job
- `GET /:id/applications` - Get job applications

### Application Routes (/api/applications)
- `GET /` - List user's applications
- `PUT /:id/status` - Update application status
- `POST /:id/message` - Send message on application

### Rating Routes (/api/ratings)
- `POST /` - Create rating/review
- `GET /user/:userId` - Get ratings for user

### Admin Routes (/api/admin)
- `GET /pending-contractors` - List pending contractor approvals
- `PUT /contractors/:id/approve` - Approve contractor profile
- `GET /stats` - Platform statistics

## Database Schema

### Users Table
- id, email, password_hash, role, created_at, updated_at
- profile data based on role

### Contractor Profiles Table
- user_id, company_name, address, phone, description, services, price_range, verified, created_at

### Worker Profiles Table
- user_id, name, skill_type, daily_wage, location, availability, experience, created_at

### Jobs Table
- id, homeowner_id, title, description, location, service_type, budget, status, created_at

### Applications Table
- id, job_id, applicant_id, type, status, message, created_at

### Ratings Table
- id, rater_id, ratee_id, job_id, rating, review, created_at

### Messages Table
- id, sender_id, receiver_id, application_id, message, created_at

## Key Features Implementation

### 1. Authentication System
- JWT token-based authentication
- Role-based access control
- Secure password hashing with bcrypt
- Token refresh mechanism

### 2. Search & Filter System
- Location-based search with PostGIS
- Service type filtering
- Price range filtering
- Rating-based sorting
- Availability filtering

### 3. Map Integration
- OpenStreetMap with Leaflet
- Contractor location pins
- Search radius visualization
- Interactive map controls

### 4. File Upload System
- Supabase Storage integration
- Image compression and optimization
- Profile photo and portfolio management
- Secure file access controls

### 5. Rating & Review System
- 5-star rating system
- Review moderation
- Aggregate rating calculations
- Verified review system

## Development Setup

### Prerequisites
- Node.js 18+
- Docker and Docker Compose
- Git

### Local Development
1. Clone repository
2. Copy `.env.example` to `.env`
3. Run `docker-compose up --build`
4. Access frontend at http://localhost:3000
5. Access backend API at http://localhost:5000
6. Database at localhost:5432

### Environment Variables
- Database connection strings
- JWT secrets
- Supabase credentials
- API URLs for deployment

## Deployment Strategy

### Frontend (Vercel)
- Auto-deploy from GitHub main branch
- Environment variables for API URLs
- Optimized production build

### Backend (Render/Railway)
- Docker container deployment
- PostgreSQL database connection
- Environment variable configuration
- Health check endpoints

### Database (Supabase/Railway)
- Free tier PostgreSQL hosting
- Migration management
- Backup and recovery setup

## CI/CD Pipeline

### GitHub Actions Workflow
1. Code push to main branch
2. Run tests (frontend and backend)
3. Build frontend production bundle
4. Deploy to Vercel
5. Deploy backend to Render
6. Run database migrations
7. Health check verification