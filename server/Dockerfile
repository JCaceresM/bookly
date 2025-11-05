# Etapa 1: Dependencias
FROM node:20-alpine AS deps
WORKDIR /app

# Habilitar y configurar pnpm con corepack
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copiar archivos de dependencias
COPY package.json pnpm-lock.yaml ./

# Instalar dependencias
RUN pnpm install --frozen-lockfile

# Etapa 2: Builder
FROM node:20-alpine AS builder
WORKDIR /app

# Habilitar y configurar pnpm con corepack
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copiar dependencias instaladas
COPY --from=deps /app/node_modules ./node_modules

# Copiar código fuente
COPY . .

# Generar Prisma Client
RUN pnpm prisma generate

# Compilar la aplicación
RUN pnpm build

# Etapa 3: Runner (Producción)
FROM node:20-alpine AS runner
WORKDIR /app

# Habilitar y configurar pnpm con corepack
RUN corepack enable && corepack prepare pnpm@latest --activate

# Crear usuario no-root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nestjs

# Copiar dependencias de producción
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/public ./public

# Cambiar al usuario no-root
USER nestjs

# Exponer puerto
EXPOSE 3008

# Comando de inicio
CMD ["sh", "-c", "pnpm prisma migrate deploy && node dist/main"]

