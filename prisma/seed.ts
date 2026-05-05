import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Clean existing data
  await prisma.task.deleteMany({})
  await prisma.projectMember.deleteMany({})
  await prisma.project.deleteMany({})
  await prisma.user.deleteMany({})

  // Create users
  const adminPassword = await bcrypt.hash('admin123', 10)
  const memberPassword = await bcrypt.hash('member123', 10)

  const adminUser = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  })

  const member1 = await prisma.user.create({
    data: {
      name: 'Member One',
      email: 'member1@example.com',
      password: memberPassword,
      role: 'MEMBER',
    },
  })

  const member2 = await prisma.user.create({
    data: {
      name: 'Member Two',
      email: 'member2@example.com',
      password: memberPassword,
      role: 'MEMBER',
    },
  })

  console.log('✅ Created 3 users')

  // Create projects
  const projectAlpha = await prisma.project.create({
    data: {
      name: 'Project Alpha',
      description: 'First flagship project for the team',
      ownerId: adminUser.id,
    },
  })

  const projectBeta = await prisma.project.create({
    data: {
      name: 'Project Beta',
      description: 'Secondary initiative with cross-team collaboration',
      ownerId: adminUser.id,
    },
  })

  console.log('✅ Created 2 projects')

  // Add users as project members
  await prisma.projectMember.createMany({
    data: [
      { projectId: projectAlpha.id, userId: adminUser.id, role: 'ADMIN' },
      { projectId: projectAlpha.id, userId: member1.id, role: 'MEMBER' },
      { projectId: projectAlpha.id, userId: member2.id, role: 'MEMBER' },
      { projectId: projectBeta.id, userId: adminUser.id, role: 'ADMIN' },
      { projectId: projectBeta.id, userId: member1.id, role: 'MEMBER' },
      { projectId: projectBeta.id, userId: member2.id, role: 'MEMBER' },
    ],
  })

  console.log('✅ Added users to projects')

  // Create tasks
  const now = new Date()
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000)
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

  await prisma.task.createMany({
    data: [
      {
        title: 'Design UI Mockups',
        description: 'Create high-fidelity mockups for the dashboard',
        status: 'TODO',
        priority: 'HIGH',
        dueDate: tomorrow,
        projectId: projectAlpha.id,
        assigneeId: member1.id,
        creatorId: adminUser.id,
      },
      {
        title: 'Set up Database',
        description: 'Configure PostgreSQL and run migrations',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        dueDate: tomorrow,
        projectId: projectAlpha.id,
        assigneeId: member2.id,
        creatorId: adminUser.id,
      },
      {
        title: 'Write API Documentation',
        description: 'Document all REST endpoints',
        status: 'DONE',
        priority: 'MEDIUM',
        dueDate: null,
        projectId: projectAlpha.id,
        assigneeId: member1.id,
        creatorId: adminUser.id,
      },
      {
        title: 'Deploy to Staging',
        description: 'Deploy Beta release to staging environment',
        status: 'TODO',
        priority: 'MEDIUM',
        dueDate: nextWeek,
        projectId: projectBeta.id,
        assigneeId: member2.id,
        creatorId: adminUser.id,
      },
      {
        title: 'Code Review',
        description: 'Review pull requests and provide feedback',
        status: 'IN_PROGRESS',
        priority: 'LOW',
        dueDate: nextWeek,
        projectId: projectBeta.id,
        assigneeId: member1.id,
        creatorId: adminUser.id,
      },
    ],
  })

  console.log('✅ Created 5 tasks')
  console.log('🎉 Seed completed successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
