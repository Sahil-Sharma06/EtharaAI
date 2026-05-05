# 🚀 Getting Started with EtharaAI

This document provides a quick overview of what's been built and the immediate next steps.

## ✅ What's Been Built

A complete full-stack Team Task Manager application with:

### Backend Components
- **NextAuth v5** authentication with Credentials provider
- **Prisma ORM** with PostgreSQL schema (7 models)
- **API Routes** for all features (13 endpoints)
- **Role-based access control** (Admin/Member)
- **Input validation** using Zod
- **Environment variable validation** at startup

### Frontend Components
- **Dashboard** with stats and task overview
- **Projects Management** (create, view, list)
- **Tasks Management** (create, assign, update, delete)
- **Team Members** management
- **Admin Console** for user management
- **Authentication Pages** (login/register)
- **Responsive Design** with Tailwind CSS

### Database Schema
- User (with roles)
- Project (with members)
- Task (with assignees and priorities)
- ProjectMember (for team access)

---

## 🎯 Immediate Next Steps

### Step 1: Get Your Database Ready

#### Option A: Neon (Recommended for Vercel)
1. Go to https://neon.tech
2. Sign up for free
3. Create a new project
4. Copy **Pooled connection string** (for `DATABASE_URL`)
5. Copy **Direct connection string** (for `DIRECT_URL`)

#### Option B: Local PostgreSQL
```bash
# Install PostgreSQL locally if not already installed
createdb ethara_ai
```

### Step 2: Configure Environment Variables

```bash
# Copy the template
cp .env.local.example .env.local

# Edit .env.local with your credentials
# Example (fill with your actual values):
# DATABASE_URL=postgresql://user:password@db.neon.tech:5432/ethara_ai?sslmode=require
# DIRECT_URL=postgresql://user:password@db.neon.tech:5432/ethara_ai?sslmode=require&direct_connection=true
# NEXTAUTH_SECRET=your-secret-from-openssl-rand-base64-32
# NEXTAUTH_URL=http://localhost:3000
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Set Up Database

```bash
# Run migrations
npx prisma migrate dev --name init

# Seed with sample data
npm run db:seed
```

### Step 5: Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000 🎉

---

## 🔐 Test Credentials

After seeding, log in with:

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | admin123 | Admin |
| member1@example.com | member123 | Member |
| member2@example.com | member123 | Member |

---

## 📁 Project Structure Quick Reference

```
EtharaAI/
│
├── app/
│   ├── api/                    # Backend API routes
│   │   ├── auth/               # NextAuth handlers
│   │   ├── projects/           # Project CRUD
│   │   ├── tasks/              # Task CRUD
│   │   ├── admin/              # Admin functions
│   │   └── health/             # Health check
│   │
│   ├── auth/                   # Auth pages (login/register)
│   ├── dashboard/              # Protected pages
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles
│
├── components/                 # Reusable UI components
│   ├── Sidebar.tsx            # Navigation sidebar
│   ├── TaskPanel.tsx          # Task detail panel
│   ├── TaskTable.tsx          # Task table view
│   ├── ProjectCard.tsx        # Project card
│   └── Navbar.tsx             # Top navigation
│
├── lib/                        # Utility functions
│   ├── auth-utils.ts          # Auth helpers
│   ├── env.ts                 # Environment validation
│   └── prisma.ts              # Prisma client singleton
│
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Sample data seeder
│
├── types/                      # TypeScript type definitions
│   └── index.ts               # All shared types
│
├── auth.ts                     # NextAuth configuration
├── middleware.ts               # Route protection middleware
└── README.md                   # Full documentation
```

---

## 🔑 Key Features by Role

### Admin Can:
- ✅ Create new projects
- ✅ Update project details
- ✅ Delete projects
- ✅ Add team members to projects
- ✅ Create tasks in any project
- ✅ Edit any task fields
- ✅ Delete any task
- ✅ View admin console
- ✅ Change user roles
- ✅ View platform statistics

### Member Can:
- ✅ View their projects
- ✅ Create tasks in projects
- ✅ Update task status (if assigned)
- ✅ View team members
- ❌ Cannot delete projects
- ❌ Cannot edit other users' tasks
- ❌ Cannot view admin console

---

## 🧪 Quick Test Workflow

1. **Log In**: Use admin@example.com / admin123
2. **View Dashboard**: See stats and recent tasks
3. **Create Project**: Click "+ New Project" on Projects page
4. **Create Task**: Enter project, click "+ New Task"
5. **Assign Task**: Select a team member
6. **Update Status**: Click task in table to open panel, change status
7. **Admin Panel**: Go to Admin to view users and toggle roles

---

## 🐛 Common Issues & Fixes

### "Database connection refused"
- Check DATABASE_URL is correct
- Verify Neon whitelist includes your IP
- Ensure both USE_CONNECTION and DIRECT_URL are properly set

### "NEXTAUTH_SECRET is undefined"
```bash
# Generate a new secret:
openssl rand -base64 32
# Copy output to NEXTAUTH_SECRET in .env.local
```

### "Prisma migration error"
```bash
# Reset everything (⚠️ deletes data):
npx prisma migrate reset

# Then reseed:
npm run db:seed
```

### "Module not found '@/something'"
- Just rebuilt TypeScript types:
```bash
npm run build
```

---

## 📝 Environment Variables Explained

| Variable | Purpose | Example |
|----------|---------|---------|
| `DATABASE_URL` | Neon pooled connection pool (normal queries) | `postgresql://user:pw@db.neon.tech/dbname?sslmode=require` |
| `DIRECT_URL` | Neon direct connection (Prisma migrations only) | `postgresql://user:pw@db.neon.tech/dbname?sslmode=require&direct_connection=true` |
| `NEXTAUTH_SECRET` | JWT signing key for sessions | `abcd1234efgh5678ijkl9012mnop3456` |
| `NEXTAUTH_URL` | Auth callback URL (must match your domain) | http://localhost:3000 (or production URL) |

---

## 🚀 Next: Deployment to Vercel

Once everything works locally:

```bash
# 1. Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# 2. Go to vercel.com
# 3. Click "Import Project"
# 4. Select your GitHub repo
# 5. Add the 4 environment variables
# 6. Deploy
# 7. Update NEXTAUTH_URL to your Vercel domain
# 8. Redeploy
```

See README.md for detailed Vercel setup instructions.

---

## 📚 File Purposes

### Authentication
- `auth.ts` - NextAuth configuration (Credentials provider, JWT)
- `lib/auth-utils.ts` - Helper functions for auth checks
- `middleware.ts` - Route protection and redirects
- `app/auth/login/page.tsx` - Login UI
- `app/auth/register/page.tsx` - Registration UI

### API Routes
- `app/api/auth/[...nextauth]/route.ts` - NextAuth handlers
- `app/api/auth/register/route.ts` - User registration
- `app/api/projects/route.ts` - Create & list projects
- `app/api/projects/[id]/route.ts` - Project CRUD
- `app/api/projects/[id]/tasks/route.ts` - Task list & creation
- `app/api/tasks/[id]/route.ts` - Task detail, update, delete
- `app/api/admin/users/[id]/role/route.ts` - Role management
- `app/api/health/route.ts` - Health check

### Pages & Components
- `app/dashboard/page.tsx` - Main dashboard
- `app/dashboard/projects/page.tsx` - Projects list
- `app/dashboard/projects/[id]/page.tsx` - Project detail
- `app/dashboard/my-tasks/page.tsx` - User's tasks
- `app/dashboard/admin/page.tsx` - Admin console

### Database
- `prisma/schema.prisma` - Database models
- `prisma/seed.ts` - Sample data generator
- `lib/prisma.ts` - Prisma client singleton

---

## ✨ You're All Set!

Everything is ready to go. Just:

1. Configure `.env.local`
2. Run `npm install`
3. Set up your database
4. Run `npm run dev`
5. Log in and start using the app!

For full documentation, see **README.md**

Happy coding! 🎉
