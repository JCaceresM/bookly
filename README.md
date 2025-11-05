# 📅 Bookly - Booking Management System

Bookly is a modern booking management system with Google Calendar integration, built with NestJS (backend) and Next.js (frontend).

## ✨ Features

- 🔐 **Authentication**: JWT + Google OAuth 2.0
- 📅 **Booking Management**: Create, view, and cancel bookings
- 📆 **Google Calendar Integration**: Sync bookings with Google Calendar
- ⚠️ **Conflict Detection**: Automatic conflict detection with existing events
- 🎨 **Modern UI**: Built with Next.js 16 and Material-UI
- 🚀 **API Documentation**: Interactive Swagger/OpenAPI docs
- 🐳 **Docker Ready**: Containerized with Docker Compose

## 🚀 Quick Start

### Prerequisites

- **Node.js 20+**
- **pnpm** (`npm install -g pnpm`)
- **Docker & Docker Compose**
- **Make**

### Get Started in 3 Steps

#### 1️⃣ Clone and Install

```bash
git clone <repository-url>
cd Bookly
make install
```

#### 2️⃣ Configure Environment

Create `server/.env`:
```env
DATABASE_URL="postgresql://bookly_user:bookly_pass@localhost:5435/bookly_db?schema=public"
JWT_SECRET="your-secret-key-change-in-production"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GOOGLE_REDIRECT_URI="http://localhost:3008/api/calendar/callback"
FRONTEND_URL="http://localhost:3030"
```

Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3008
```

#### 3️⃣ Start Everything

**Terminal 1 - Backend:**
```bash
make start
```
This will start PostgreSQL, run migrations, and start the backend on `http://localhost:3008`

**Terminal 2 - Frontend:**
```bash
cd frontend && pnpm dev
```
Frontend will be available on `http://localhost:3030`

**🎉 That's it!** Open [http://localhost:3030](http://localhost:3030) in your browser.

## 📚 Available Commands

### Makefile Commands

| Command | Description |
|---------|-------------|
| `make` or `make start` | Start Docker, run migrations and run server
| `make install` | Install all dependencies |
| `make start-services` | Start only Docker services (PostgreSQL) |
| `make stop-services` | Stop Docker services |
| `make db-migrate` | Run Prisma migrations |
| `make build-images` | Build Docker images |
| `make logs` | View Docker logs |
| `make clean` | Clean Docker volumes |

### Additional Commands

**Frontend:**
```bash
cd frontend && pnpm run dev        # Start dev server
cd frontend && pnpm run build      # Build for production
cd frontend && pnpm run lint       # Lint code
```

**Backend:**
```bash
cd server && pnpm run start:dev    # Start dev server with hot-reload
cd server && pnpm run build        # Build for production
cd server && pnpm run lint         # Lint code
cd server && pnpm run test         # Run tests
```

**Database:**
```bash
cd server && pnpm run prisma:studio     # Open Prisma Studio GUI
cd server && pnpm run prisma:migrate    # Run migrations
cd server && pnpm run db:reset          # Reset database (⚠️ deletes all data)
```

## 🏗️ Project Structure

```
Bookly/
├── server/              # NestJS Backend
│   ├── src/
│   │   ├── auth/        # Authentication module
│   │   ├── bookings/    # Bookings module
│   │   ├── calendar/    # Google Calendar integration
│   │   ├── users/       # Users module
│   │   └── prisma/      # Prisma service
│   ├── prisma/
│   │   └── schema.prisma
│   ├── Dockerfile
│   └── package.json
│
├── frontend/            # Next.js Frontend
│   ├── src/
│   │   ├── app/         # Next.js App Router
│   │   ├── components/  # React components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── lib/         # Utilities and API clients
│   │   └── types/       # TypeScript types
│   └── package.json
│
├── docker-compose.yml   # Docker Compose configuration
├── Makefile            # Command runner
└── README.md           # This file
```

## 🔧 Development Workflow

### Daily Development

```bash
# Terminal 1: Backend
make start

# Terminal 2: Frontend
cd frontend && pnpm dev
```

Both backend (`http://localhost:3008`) and frontend (`http://localhost:3030`) support hot-reload.

### Making Changes

1. **Code Changes**: Both backend and frontend auto-reload on file changes
2. **Database Schema Changes**: Create a migration
3. **New Dependencies**: Run `make install`

### Database Migrations

When you modify `server/prisma/schema.prisma`:

```bash
cd server && pnpm prisma migrate dev --name your_migration_name
```

## 📝 API Documentation

Once the backend is running, access the interactive Swagger/OpenAPI documentation:

**🔗 [http://localhost:3008/api/docs](http://localhost:3008/api/docs)**

View all endpoints, test API calls, and check request/response schemas.

## 🗄️ Database Management

Open Prisma Studio (visual database editor):

```bash
cd server && pnpm prisma:studio
```

**🔗 [http://localhost:5555](http://localhost:5555)** - Browse and edit data, view relationships.

## 🔑 Google Calendar Integration

**Setup Steps:**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable **Google Calendar API** (APIs & Services > Library)
4. Create **OAuth 2.0 Credentials** (APIs & Services > Credentials)
   - Application type: Web application
   - Authorized redirect URI: `http://localhost:3008/api/calendar/callback`
5. Add credentials to `server/.env`:
   ```env
   GOOGLE_CLIENT_ID="your-client-id"
   GOOGLE_CLIENT_SECRET="your-client-secret"
   ```
6. Restart backend

## 📝 Environment Variables Reference

### Backend (server/.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5435/bookly_db` |
| `JWT_SECRET` | Secret for JWT tokens | Random string (min 32 chars) |
| `JWT_EXPIRES_IN` | Token expiration | `7d`, `24h`, etc. |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID | From Google Console |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Secret | From Google Console |
| `GOOGLE_REDIRECT_URI` | OAuth callback URL | `http://localhost:3008/api/calendar/callback` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:3030` |
| `PORT` | Backend port | `3008` |
| `NODE_ENV` | Environment | `development` or `production` |

### Frontend (frontend/.env.local)

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:3008` |

---

## 🚀 Tech Stack

**Backend:**
- NestJS
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Google OAuth 2.0
- Swagger/OpenAPI

**Frontend:**
- Next.js 14 (App Router)
- React
- Material-UI
- TypeScript
- date-fns

**DevOps:**
- Docker & Docker Compose
- Make

---

Made with ❤️ by **Jonas Caceres Marte**
