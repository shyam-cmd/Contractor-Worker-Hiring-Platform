# BuildConnect - Contractor & Worker Hiring Platform

A full-stack web application that connects homeowners with verified contractors and skilled workers for construction and home improvement projects.

## 🏗️ Features

### For Homeowners
- **Search & Filter**: Find contractors by location, service type, and ratings
- **Interactive Map**: View contractor locations with Leaflet integration
- **Job Posting**: Create detailed job requirements and receive applications
- **Rating System**: Rate and review completed work
- **Messaging**: Communicate with contractors through the platform

### For Contractors & Workers
- **Profile Management**: Create detailed profiles with services and portfolios
- **Job Applications**: Apply to relevant job postings
- **Rating Building**: Build reputation through customer reviews
- **Availability Management**: Update availability status

### For Admins
- **User Management**: Monitor platform activity and users
- **Profile Approvals**: Review and approve contractor profiles
- **Platform Analytics**: View statistics and performance metrics

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Query (TanStack Query)
- **Maps**: Leaflet with OpenStreetMap
- **Forms**: React Hook Form
- **HTTP Client**: Axios

### Backend
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL with PostGIS
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express Validator
- **Security**: Helmet, CORS, Rate Limiting

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **CI/CD**: GitHub Actions
- **Hosting**: Vercel (Frontend), Render (Backend)
- **Database**: Supabase/Railway PostgreSQL

## 📁 Project Structure

```
/
├── frontend/                 # Next.js frontend application
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── components/      # Reusable components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utilities and helpers
│   │   ├── services/       # API services
│   │   └── types/          # TypeScript types
│   ├── public/             # Static assets
│   └── package.json
│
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
│   └── package.json
│
├── database/               # Database setup
│   ├── init.sql           # Database initialization
│   └── seed-data.sql      # Sample data
│
├── docker-compose.yml     # Local development setup
├── .env.example          # Environment variables template
├── .github/              # GitHub Actions CI/CD
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker and Docker Compose
- Git

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/buildconnect.git
   cd buildconnect
   ```

2. **Copy environment variables**
   ```bash
   cp .env.example .env
   ```

3. **Start with Docker Compose**
   ```bash
   docker-compose up --build
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Database Admin: http://localhost:8080 (Adminer)

### Manual Setup (Alternative)

1. **Setup Database**
   ```bash
   # Install PostgreSQL and create database
   createdb contractor_platform
   
   # Run migrations
   psql -d contractor_platform -f database/init.sql
   psql -d contractor_platform -f database/seed-data.sql
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## 🔐 Demo Accounts

Use these accounts to test the platform:

| Role | Email | Password |
|------|-------|----------|
| Homeowner | homeowner@demo.com | password123 |
| Contractor | contractor@demo.com | password123 |
| Worker | worker@demo.com | password123 |
| Admin | admin@demo.com | password123 |

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Type Checking
```bash
# Backend
cd backend && npm run type-check

# Frontend
cd frontend && npm run type-check
```

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `out`
4. Add environment variables from `.env.example`

### Backend (Render)
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `npm run build`
4. Set start command: `npm start`
5. Add environment variables from `.env.example`

### Database (Railway/Supabase)
1. Create a new PostgreSQL database
2. Run the initialization scripts
3. Update database connection strings in environment variables

## 🛣️ API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Contractor Endpoints
- `GET /api/contractors` - List contractors with filters
- `GET /api/contractors/:id` - Get contractor details
- `POST /api/contractors` - Create contractor profile
- `PUT /api/contractors/:id` - Update contractor profile

### Job Endpoints
- `GET /api/jobs` - List jobs
- `POST /api/jobs` - Create job posting
- `GET /api/jobs/:id` - Get job details
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job

### Application Endpoints
- `POST /api/jobs/:id/apply` - Apply to job
- `GET /api/applications` - List applications
- `PUT /api/applications/:id/status` - Update application status

## 🎨 Design System

The platform uses a consistent design system with:
- **Colors**: Primary blue, secondary gray, accent yellow
- **Typography**: Inter font family
- **Components**: Reusable React components with Tailwind CSS
- **Animations**: Smooth transitions and micro-interactions

## 🔒 Security Features

- **Authentication**: JWT-based authentication
- **Authorization**: Role-based access control
- **Input Validation**: Server-side validation with Express Validator
- **Rate Limiting**: API rate limiting to prevent abuse
- **CORS**: Cross-origin resource sharing configuration
- **Helmet**: Security headers
- **Password Hashing**: bcrypt with 12 rounds

## 📊 Database Schema

The platform uses a PostgreSQL database with the following main tables:

- **users**: User accounts and authentication
- **contractor_profiles**: Contractor company profiles
- **worker_profiles**: Individual worker profiles
- **jobs**: Job postings from homeowners
- **applications**: Job applications from contractors/workers
- **ratings**: User ratings and reviews
- **messages**: Communication between users

## 🚀 Performance Optimizations

- **Database Indexing**: Optimized queries with proper indexes
- **Caching**: React Query for frontend caching
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic code splitting with Next.js
- **Lazy Loading**: Components and images loaded on demand

## 🧩 Extensibility

The platform is designed to be easily extensible:
- **Plugin Architecture**: Add new services and features
- **API Design**: RESTful API with clear separation of concerns
- **Microservices Ready**: Can be split into microservices
- **Third-party Integrations**: Easy to add payment, messaging, etc.

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection**
   - Ensure PostgreSQL is running
   - Check connection strings in environment variables

2. **Port Conflicts**
   - Change ports in `docker-compose.yml` if needed
   - Update environment variables accordingly

3. **Build Errors**
   - Clear node_modules and reinstall
   - Check TypeScript compilation errors

4. **Authentication Issues**
   - Verify JWT secrets are set correctly
   - Check token expiration settings

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, please:
1. Check the troubleshooting section
2. Search existing issues
3. Create a new issue with detailed information

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the React framework
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [PostgreSQL](https://www.postgresql.org/) for the database
- [Leaflet](https://leafletjs.com/) for maps
- [Vercel](https://vercel.com/) for hosting
- [Render](https://render.com/) for backend hosting

---

Built with ❤️ by the BuildConnect team