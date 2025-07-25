# Link Shrink

A modern, full-stack URL shortening service built with TypeScript, Next.js, Express, and PostgreSQL.

## Features

- 🔗 URL shortening with custom short codes
- 📊 Analytics tracking (clicks, referrers, geographic data)
- 🔐 User authentication and authorization
- ⚡ Redis caching for fast redirects
- 🎨 Modern UI with Next.js and Tailwind CSS
- 🛡️ Rate limiting and security features
- 📱 Responsive design

## Project Structure

This is a monorepo project managed with pnpm workspaces:

```
link-shrink/
├── apps/
│   ├── backend/          # Express API server
│   └── frontend/         # Next.js web application
├── packages/
│   ├── database/         # Database models and migrations
│   └── shared/           # Shared types, validators, and utilities
└── docker/               # Docker configuration (optional)
```

## Tech Stack

### Frontend

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Query** - Data fetching and caching
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Zod** - Schema validation

### Backend

- **Express** - Web framework
- **TypeScript** - Type safety
- **PostgreSQL** - Primary database
- **Redis** - Caching layer
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security middleware
- **Morgan** - Logging

## Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL >= 14
- Redis >= 6

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Set Up Environment Variables

Copy the example environment file and update with your values:

```bash
cp .env.example .env
```

Required environment variables:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/link_shrink
REDIS_URL=redis://localhost:6379

# Backend
PORT=3001
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-this

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 3. Set Up the Database

Create the database:

```bash
createdb link_shrink
```

Run migrations:

```bash
cd packages/database
pnpm migrate:up
```

### 4. Start Development Servers

Start all services in parallel:

```bash
pnpm dev
```

This will start:

- Backend API on <http://localhost:3001>
- Frontend on <http://localhost:3000>

Or start them individually:

```bash
# Backend only
cd apps/backend
pnpm dev

# Frontend only
cd apps/frontend
pnpm dev
```

## Available Scripts

### Root Level

```bash
pnpm dev          # Start all services in development mode
pnpm build        # Build all packages
pnpm test         # Run tests in all packages
pnpm lint         # Lint all packages
pnpm format       # Format code with Prettier
pnpm type-check   # Run TypeScript type checking
pnpm clean        # Clean all build artifacts
```

### Backend (apps/backend)

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm test         # Run tests
pnpm lint         # Lint code
```

### Frontend (apps/frontend)

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Lint code
```

### Database (packages/database)

```bash
pnpm migrate:create  # Create a new migration
pnpm migrate:up      # Run pending migrations
pnpm migrate:down    # Rollback last migration
pnpm seed            # Seed database with test data
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token

### Links

- `POST /api/links` - Create a new short link
- `GET /api/links` - Get user's links (authenticated)
- `GET /api/links/:shortCode` - Get link details
- `PUT /api/links/:shortCode` - Update link (authenticated)
- `DELETE /api/links/:shortCode` - Delete link (authenticated)
- `GET /api/links/:shortCode/analytics` - Get link analytics (authenticated)

### Redirect

- `GET /:shortCode` - Redirect to original URL

## Database Schema

### Users Table

- `id` - UUID primary key
- `email` - Unique email address
- `username` - Unique username
- `password_hash` - Hashed password
- `created_at` - Timestamp
- `updated_at` - Timestamp

### Links Table

- `id` - UUID primary key
- `short_code` - Unique short code
- `original_url` - Original URL
- `user_id` - Foreign key to users (nullable)
- `clicks` - Click count
- `is_active` - Active status
- `expires_at` - Expiration date (nullable)
- `created_at` - Timestamp
- `updated_at` - Timestamp

### Analytics Table

- `id` - UUID primary key
- `link_id` - Foreign key to links
- `clicked_at` - Timestamp
- `user_agent` - Browser user agent
- `referer` - Referrer URL
- `ip_address` - IP address
- `country` - Country code
- `city` - City name

## Development

### Code Style

This project uses:

- **ESLint** for linting
- **Prettier** for code formatting
- **TypeScript** for type checking

Run linting and formatting:

```bash
pnpm lint
pnpm format
```

### Type Checking

Run TypeScript type checking across all packages:

```bash
pnpm type-check
```

## Deployment

### Build for Production

```bash
pnpm build
```

### Environment Variables for Production

Make sure to set appropriate production values for:

- `NODE_ENV=production`
- `DATABASE_URL` - Production database URL
- `REDIS_URL` - Production Redis URL
- `JWT_SECRET` - Strong secret key
- `SHORT_URL_DOMAIN` - Your production domain

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
