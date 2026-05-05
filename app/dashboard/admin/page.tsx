import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

interface UserWithMetadata {
  id: string
  name: string
  email: string
  role: string
  createdAt: Date
}

export default async function AdminPage() {
  const session = await auth()

  if (!session?.user) {
    redirect('/auth/login')
  }

  if (session.user.role !== 'ADMIN') {
    redirect('/dashboard')
  }

  const [users, totalProjects, totalTasks] = await Promise.all([
    prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    }),
    prisma.project.count(),
    prisma.task.count(),
  ])

  const totalUsers = users.length

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Admin Panel</h1>
        <p className="text-gray-600 mt-1">Manage platform settings and users</p>
      </div>

      {/* Platform Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
          <p className="text-gray-600 text-sm font-medium">Total Users</p>
          <p className="text-4xl font-bold text-gray-800 mt-2">{totalUsers}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
          <p className="text-gray-600 text-sm font-medium">Total Projects</p>
          <p className="text-4xl font-bold text-gray-800 mt-2">
            {totalProjects}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
          <p className="text-gray-600 text-sm font-medium">Total Tasks</p>
          <p className="text-4xl font-bold text-gray-800 mt-2">{totalTasks}</p>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Users</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Joined
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user: UserWithMetadata) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        user.role === 'ADMIN'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <AdminUserActions
                      userId={user.id}
                      currentUserRole={session.user.role}
                      currentUserId={session.user.id}
                      userRole={user.role}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function AdminUserActions({
  userId,
  currentUserRole,
  currentUserId,
  userRole,
}: {
  userId: string
  currentUserRole: string
  currentUserId: string
  userRole: string
}) {
  const isCurrentUser = userId === currentUserId
  const nextRole = userRole === 'ADMIN' ? 'MEMBER' : 'ADMIN'

  const handleToggleRole = async () => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/role`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: nextRole }),
      })

      if (res.ok) {
        window.location.reload()
      }
    } catch (error) {
      console.error('Failed to update role:', error)
    }
  }

  return (
    <button
      onClick={handleToggleRole}
      disabled={isCurrentUser}
      title={isCurrentUser ? 'Cannot change your own role' : ''}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
        isCurrentUser
          ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
          : 'bg-blue-600 hover:bg-blue-700 text-white'
      }`}
    >
      {isCurrentUser
        ? 'Current User'
        : `Make ${nextRole === 'ADMIN' ? 'Admin' : 'Member'}`}
    </button>
  )
}
