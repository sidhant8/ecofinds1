# Development Guide

## Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Redis 6+
- npm or yarn

### Initial Setup

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd ecofinds
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Set up the database**
   ```bash
   # Start PostgreSQL and Redis services
   # Update DATABASE_URL in .env
   npm run db:migrate
   npm run db:seed
   ```

4. **Start development servers**
   ```bash
   npm run dev
   ```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Project Structure

```
ecofinds/
├── frontend/                 # Next.js React application
│   ├── components/          # Reusable UI components
│   ├── pages/              # Next.js pages and API routes
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   └── styles/             # Global styles and Tailwind config
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # Database models
│   │   ├── middleware/     # Custom middleware
│   │   ├── routes/         # API routes
│   │   └── services/       # Business logic
│   └── prisma/             # Database schema and migrations
├── shared/                  # Shared types and utilities
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Shared utility functions
└── docs/                   # Documentation
```

## Development Workflow

### Frontend Development
- Uses Next.js 14 with App Router
- Styled with Tailwind CSS
- State management with Zustand
- Data fetching with React Query
- Animations with Framer Motion

### Backend Development
- Express.js with TypeScript
- Prisma ORM for database operations
- JWT for authentication
- Redis for caching and sessions
- Cloudinary for image storage

### Database
- PostgreSQL as primary database
- Prisma for schema management
- Migrations for schema changes

## Code Style

### TypeScript
- Strict mode enabled
- Consistent naming conventions
- Proper type definitions
- Interface over type when possible

### React/Next.js
- Functional components with hooks
- Custom hooks for reusable logic
- Proper error boundaries
- SEO optimization

### API Design
- RESTful endpoints
- Consistent response format
- Proper HTTP status codes
- Input validation with Joi

## Testing

### Frontend Testing
```bash
npm run test:frontend
```

### Backend Testing
```bash
npm run test:backend
```

### E2E Testing
```bash
npm run test:e2e
```

## Environment Variables

### Required
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for JWT tokens
- `REDIS_URL` - Redis connection string

### Optional
- `CLOUDINARY_*` - Image storage configuration
- `STRIPE_*` - Payment processing
- `SENDGRID_API_KEY` - Email notifications
- `GOOGLE_MAPS_API_KEY` - Location services

## Deployment

### Production Build
```bash
npm run build
```

### Environment Setup
1. Set production environment variables
2. Run database migrations
3. Start the application

### Docker (Optional)
```bash
docker-compose up -d
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Add tests if applicable
4. Run linting and tests
5. Submit a pull request

## Troubleshooting

### Common Issues

**Database connection errors**
- Check PostgreSQL is running
- Verify DATABASE_URL in .env
- Run migrations: `npm run db:migrate`

**Redis connection errors**
- Check Redis is running
- Verify REDIS_URL in .env

**Build errors**
- Clear node_modules and reinstall
- Check TypeScript errors
- Verify all dependencies are installed

**Image upload issues**
- Check Cloudinary configuration
- Verify file size limits
- Check allowed file types
