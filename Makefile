.PHONY: start start-dev start-services stop-services db-migrate build-images logs install clean

default: start

# Start everything: services, migrations and backend
start: start-services db-migrate
	cd server && pnpm start:dev

# Start Docker services (PostgreSQL)
start-services:
	docker compose up -d postgres

# Stop Docker services
stop-services:
	docker compose down

# Run database migrations
db-migrate:
	cd server && pnpm prisma:generate
	cd server && pnpm prisma:migrate

# Build Docker images
build-images:
	docker compose build

# Build specific service
build-backend:
	docker compose build backend

build-frontend:
	docker compose build frontend

# Install dependencies
install:
	cd server && pnpm install
	cd frontend && pnpm install

# View logs
logs:
	docker compose logs -f

# View logs for specific service
logs-backend:
	docker compose logs -f backend

logs-frontend:
	docker compose logs -f frontend

logs-db:
	docker compose logs -f postgres

# Clean Docker volumes
clean:
	docker compose down -v

