# EtharaAI - Team Task Manager

A complete full-stack team task management web application built with modern technologies. Manage projects, assign tasks, track progress, and collaborate seamlessly with your team.

## 🎯 Features

- **User Authentication**: Secure sign up and login with NextAuth v5
- **Role-Based Access Control**: Admin and Member roles with different permissions
- **Project Management**: Create, view, and manage projects
- **Task Management**: Create, assign, update, and delete tasks with priorities and deadlines
- **Team Collaboration**: Add team members to projects with role assignments
- **Responsive Design**: Beautiful UI that works on desktop and mobile devices
- **Real-time Dashboard**: View your tasks, projects, and team activity at a glance
- **Admin Console**: Manage users and view platform-wide statistics

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript |
| **Styling** | Tailwind CSS |
| **Backend** | Next.js API Routes |
| **Database** | PostgreSQL (Neon - serverless) |
| **ORM** | Prisma |
| **Authentication** | NextAuth.js v5 (JWT strategy) |
| **Password Hashing** | bcryptjs |
| **Validation** | Zod |
| **Deployment** | Vercel |

## 📋 Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (Neon)
- Git

## 🚀 Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/EtharaAI.git
cd EtharaAI
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
DIRECT_URL=postgresql://user:password@host/dbname?sslmode=require
NEXTAUTH_SECRET=your-super-secret-key-generate-with-openssl-rand-base64-32
NEXTAUTH_URL=http://localhost:3000
```

### 4. Neon Database Setup

1. Go to [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the **Pooled Connection String** → `DATABASE_URL`
4. Copy the **Direct Connection String** → `DIRECT_URL`

### 5. Run Database Migrations

```bash
npx prisma migrate dev --name init
```

### 6. Seed the Database

```bash
npm run db:seed
```

This creates:
- 1 Admin user: `admin@example.com` (password: `admin123`)
- 2 Member users: `member1@example.com`, `member2@example.com` (password: `member123`)
- 2 projects with sample tasks

### 7. Start Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

## 🔐 Default Credentials

After seeding, you can log in with:

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | admin123 | ADMIN |
| member1@example.com | member123 | MEMBER |
| member2@example.com | member123 | MEMBER |

## 📱 Available Routes

### Authentication
- `GET /auth/login` - Login page
- `GET /auth/register` - Registration page
- `POST /api/auth/register` - Register new user

### Dashboard
- `GET /dashboard` - Main dashboard with stats
- `GET /dashboard/projects` - View all projects
- `GET /dashboard/projects/:id` - Project detail page
- `GET /dashboard/my-tasks` - View assigned tasks
- `GET /dashboard/admin` - Admin panel (admin only)

### API Routes

#### Projects
- `GET /api/projects` - Get all projects (user is member)
- `POST /api/projects` - Create project (admin only)
- `GET /api/projects/:id` - Get project details
- `PATCH /api/projects/:id` - Update project (admin only)
- `DELETE /api/projects/:id` - Delete project (admin only)

#### Project Members
- `POST /api/projects/:id/members` - Add member to project (admin only)

#### Tasks
- `GET /api/projects/:id/tasks` - Get project tasks
- `POST /api/projects/:id/tasks` - Create task
- `GET /api/tasks/:id` - Get task details
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task (admin or creator)

#### Admin
- `PATCH /api/admin/users/:id/role` - Change user role (admin only)

#### Health Check
- `GET /api/health` - Health check (no auth required)

## 👥 Role Permissions

### Admin
- ✅ Create projects
- ✅ Update project details
- ✅ Delete projects
- ✅ Add/remove team members
- ✅ Create tasks in any project
- ✅ Update any task (all fields)
- ✅ Delete any task
- ✅ Change user roles
- ✅ View admin panel
- ✅ Demote themselves to MEMBER

### Member
- ✅ View projects they're part of
- ✅ Create tasks in their projects
- ✅ Update task status (if assigned)
- ✅ View team members
- ❌ Delete projects
- ❌ Update other users' tasks
- ❌ Change user roles

## 🗄️ Database Schema

### User
- `id` (UUID, primary key)
- `name` (string)
- `email` (unique string)
- `password` (hashed string)
- `role` (enum: ADMIN, MEMBER)
- `createdAt` (timestamp)

### Project
- `id` (UUID, primary key)
- `name` (string)
- `description` (optional text)
- `ownerId` (UUID, foreign key → User)
- `createdAt` (timestamp)

### ProjectMember
- `id` (UUID, primary key)
- `projectId` (UUID, foreign key → Project)
- `userId` (UUID, foreign key → User)
- `role` (enum: ADMIN, MEMBER)
- Unique constraint on [projectId, userId]

### Task
- `id` (UUID, primary key)
- `title` (string)
- `description` (optional text)
- `status` (enum: TODO, IN_PROGRESS, DONE)
- `priority` (enum: LOW, MEDIUM, HIGH)
- `dueDate` (optional datetime)
- `projectId` (UUID, foreign key → Project)
- `assigneeId` (optional UUID, foreign key → User)
- `creatorId` (UUID, foreign key → User)
- `createdAt` (timestamp)

## 🚀 Deployment on Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Click "Continue"

### 3. Add Environment Variables

In the Vercel dashboard, add:
- `DATABASE_URL` - Your Neon pooled connection string
- `DIRECT_URL` - Your Neon direct connection string
- `NEXTAUTH_SECRET` - Generate with: `openssl rand -base64 32`
- `NEXTAUTH_URL` - Your Vercel domain (e.g., `https://yourproject.vercel.app`)

### 4. Deploy

1. Click "Deploy"
2. Wait for deployment to complete
3. Visit your live URL

### 5. Run Migrations on Vercel

```bash
# In your local terminal:
npx prisma migrate deploy

# Or seed again if needed:
npm run db:seed
```

## 📊 Database Seeding

The seed file (`prisma/seed.ts`) creates:

```
1 Admin User
├── Email: admin@example.com
├── Password: admin123 (hashed)
└── Role: ADMIN

2 Member Users
├── member1@example.com (hashed: member123)
├── member2@example.com (hashed: member123)
└── Role: MEMBER

2 Projects (owned by admin)
├── Project Alpha
│   ├── Description: "First flagship project for the team"
│   └── 5 tasks with various statuses
└── Project Beta
    ├── Description: "Secondary initiative with cross-team collaboration"
    └── Tasks with different assignments

All 3 users added as ProjectMembers to both projects
```

## 🧪 Testing the Application

### Test Authentication
1. Go to `/auth/login`
2. Log in with `admin@example.com` / `admin123`
3. Verify redirect to `/dashboard`

### Test Projects
1. Click "Projects" in sidebar
2. As admin, click "+ New Project"
3. Create a new project
4. Verify it appears in the grid

### Test Tasks
1. Enter a project detail page
2. Click "+ New Task"
3. Fill form and create
4. Verify task appears in the task table

### Test Admin Functions
1. Go to `/dashboard/admin` (admin only)
2. View platform statistics
3. Click "Make Member" to demote an admin
4. Verify role changes

## 🐛 Troubleshooting

### Database Connection Error
- Verify `DATABASE_URL` and `DIRECT_URL` are correct
- Check Neon whitelist includes your IP
- Ensure both URLs use `sslmode=require`

### Prisma Migration Issues
```bash
# Reset database (⚠️ destructive)
npx prisma migrate reset

# Or clear and reseed
npx prisma db push --force-reset
npm run db:seed
```

### NextAuth JWT Issues
- Regenerate `NEXTAUTH_SECRET`
- Clear browser cookies
- Restart dev server

### Build Errors
```bash
# Clear Prisma cache
rm -rf node_modules/.prisma

# Regenerate
npm install
npm run build
```

## 📝 Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | Neon pooled connection | `postgresql://...?sslmode=require` |
| `DIRECT_URL` | Neon direct connection | `postgresql://...?sslmode=require` |
| `NEXTAUTH_SECRET` | JWT signing key | `base64-encoded-secret` |
| `NEXTAUTH_URL` | Auth callback URL | `http://localhost:3000` |

## 📚 Project Structure

```
EtharaAI/
├── app/
│   ├── api/                    # API routes
│   ├── auth/                  # Auth pages (login, register)
│   ├── dashboard/             # Protected dashboard pages
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home redirect
│   └── globals.css            # Global styles
├── components/                # Reusable React components
├── lib/                       # Utilities (auth, env, prisma)
├── prisma/                    # Database schema & seed
├── types/                     # TypeScript types
├── auth.ts                    # NextAuth config
├── middleware.ts              # Auth middleware
├── package.json
├── tsconfig.json
└── README.md                  # This file
```

## 🔗 API Examples

### Create a Project (Admin)
```bash
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"name":"My Project","description":"A description"}'
```

### Create a Task
```bash
curl -X POST http://localhost:3000/api/projects/PROJECT_ID/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Complete design",
    "description":"Design the UI",
    "priority":"HIGH",
    "status":"TODO"
  }'
```

### Update Task Status
```bash
curl -X PATCH http://localhost:3000/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -d '{"status":"IN_PROGRESS"}'
```

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 💬 Support

For support, email: support@ethara.ai or open an issue on GitHub.

---

**Happy task managing! 🚀**
