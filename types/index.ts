import type { DefaultSession, NextAuthConfig } from 'next-auth'
import type { JWT } from 'next-auth/jwt'

declare module 'next-auth' {
  interface Session extends DefaultSession {
    user: {
      id: string
      role: 'ADMIN' | 'MEMBER'
    } & DefaultSession['user']
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    role: 'ADMIN' | 'MEMBER'
  }
}

export type ProjectWithCounts = {
  id: string
  name: string
  description: string | null
  ownerId: string
  createdAt: Date
  memberCount: number
  taskCounts: {
    total: number
    todo: number
    inProgress: number
    done: number
  }
}

export type TaskWithRelations = {
  id: string
  title: string
  description: string | null
  status: 'TODO' | 'IN_PROGRESS' | 'DONE'
  priority: 'LOW' | 'MEDIUM' | 'HIGH'
  dueDate: Date | null
  createdAt: Date
  projectId: string
  assigneeId: string | null
  creatorId: string
  assignee: {
    id: string
    name: string
    email: string
  } | null
  creator: {
    id: string
    name: string
    email: string
  }
}

export type MemberWithUser = {
  id: string
  projectId: string
  userId: string
  role: 'ADMIN' | 'MEMBER'
  user: {
    id: string
    name: string
    email: string
  }
}
