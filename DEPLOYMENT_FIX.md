# Vercel Deployment Fix Guide

## Problem
Your deployment succeeds but the site errors because SQLite (`file:./dev.db`) doesn't work on Vercel's serverless platform.

## Quick Fix Steps

### Option 1: Use Turso (SQLite-compatible, recommended)

1. **Create Turso Database**
   ```bash
   # Install Turso CLI
   curl -sSfL https://get.tur.so/install.sh | bash
   
   # Sign up/login
   turso auth signup
   
   # Create database
   turso db create miragelsd-db
   
   # Get connection URL
   turso db show miragelsd-db --url
   turso db tokens create miragelsd-db
   ```

2. **Update Prisma Schema**
   ```prisma
   datasource db {
     provider = "libsql"
     url      = env("DATABASE_URL")
   }
   ```

3. **Install Turso Adapter**
   ```bash
   npm install @prisma/adapter-libsql @libsql/client
   ```

4. **Update `/src/lib/prisma.ts`**
   ```typescript
   import { PrismaClient } from '@prisma/client'
   import { PrismaLibSQL } from '@prisma/adapter-libsql'
   import { createClient } from '@libsql/client'

   const createPrismaClient = () => {
     const client = createClient({
       url: process.env.DATABASE_URL!,
       authToken: process.env.TURSO_AUTH_TOKEN!,
     })
     const adapter = new PrismaLibSQL(client)
     return new PrismaClient({ adapter })
   }

   const globalForPrisma = globalThis as unknown as {
     prisma: PrismaClient | undefined
   }

   export const prisma = globalForPrisma.prisma ?? createPrismaClient()

   if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
   ```

5. **Set Vercel Environment Variables**
   ```
   DATABASE_URL=libsql://your-db.turso.io
   TURSO_AUTH_TOKEN=your-auth-token
   ```

### Option 2: Use Neon (PostgreSQL)

1. **Create Neon Database** at neon.tech

2. **Update Prisma Schema**
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

3. **Set in Vercel**
   ```
   DATABASE_URL=postgresql://user:pass@host/database?sslmode=require
   ```

### Deployment Steps

1. **Push schema to cloud database**
   ```bash
   npx prisma db push
   ```

2. **Commit changes**
   ```bash
   git add .
   git commit -m "Switch to cloud database for Vercel deployment"
   git push
   ```

3. **Redeploy on Vercel**
   - The deployment should now work correctly

## Testing
Visit your domains after deployment:
- https://miragelsd.org
- https://miragelsd-org-git-main-charlielzs-projects.vercel.app