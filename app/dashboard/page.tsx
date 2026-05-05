import { prisma } from '@/lib/prisma'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const session = await auth()

  if (!session?.user) {
    redirect('/auth/login')
  }

  const userId = session.user.id

  // Get all projects where user is a member
  const projects = await prisma.project.findMany({
    where: {
      members: {
        some: {
          userId,
        },
      },
    },
  })

  // Get all tasks assigned to user
  const myTasks = await prisma.task.findMany({
    where: {
      assigneeId: userId,
    },
    orderBy: {
      dueDate: 'asc',
    },
    take: 5,
  })

  // Get all tasks for user (for stats)
  const allTasks = await prisma.task.findMany({
    where: {
      project: {
        members: {
          some: {
            userId,
          },
        },
      },
    },
  })

  // Calculate stats
  const totalProjects = projects.length
  const totalTasks = allTasks.length
  const tasksInProgress = allTasks.filter(
    (t) => t.status === 'IN_PROGRESS'
  ).length
  const overdueTasks = allTasks.filter((t) => {
    if (!t.dueDate) return false
    return new Date(t.dueDate) < new Date() && t.status !== 'DONE'
  }).length

  // Get tasks with relations
  const myTasksWithRelations = await Promise.all(
    myTasks.map(async (task) => {
      const project = await prisma.project.findUnique({
        where: { id: task.projectId },
      })
      const assignee = await prisma.user.findUnique({
        where: { id: task.assigneeId || '' },
      })
      return {
        ...task,
        project,
        assignee,
      }
    })
  )

  const formatDate = (date: Date | null) => {
    if (!date) return 'No date'
    return new Date(date).toLocaleDateString()
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
          <p className="text-gray-600 text-sm font-medium">Total Projects</p>
          <p className="text-4xl font-bold text-gray-800 mt-2">
            {totalProjects}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
          <p className="text-gray-600 text-sm font-medium">Total Tasks</p>
          <p className="text-4xl font-bold text-gray-800 mt-2">
            {totalTasks}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-orange-600">
          <p className="text-gray-600 text-sm font-medium">In Progress</p>
          <p className="text-4xl font-bold text-gray-800 mt-2">
            {tasksInProgress}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-600">
          <p className="text-gray-600 text-sm font-medium">Overdue</p>
          <p className="text-4xl font-bold text-gray-800 mt-2">
            {overdueTasks}
          </p>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">
            My Recent Tasks
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Project
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Due Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {myTasksWithRelations.length > 0 ? (
                myTasksWithRelations.map((task) => (
                  <tr key={task.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {task.title}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {task.project?.name || 'Unknown'}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          task.status === 'TODO'
                            ? 'bg-gray-100 text-gray-800'
                            : task.status === 'IN_PROGRESS'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {task.status === 'IN_PROGRESS'
                          ? 'In Progress'
                          : task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {formatDate(task.dueDate)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    No tasks assigned to you
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
