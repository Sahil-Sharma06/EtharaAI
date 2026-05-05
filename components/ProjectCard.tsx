'use client'

import Link from 'next/link'

interface ProjectCardProps {
  id: string
  name: string
  description?: string
  memberCount: number
  taskCounts?: {
    total: number
    done: number
  }
}

export default function ProjectCard({
  id,
  name,
  description,
  memberCount,
  taskCounts = { total: 0, done: 0 },
}: ProjectCardProps) {
  const progress =
    taskCounts.total > 0
      ? Math.round((taskCounts.done / taskCounts.total) * 100)
      : 0

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{name}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {description || 'No description'}
      </p>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm text-gray-600">
          <span>{memberCount} member{memberCount !== 1 ? 's' : ''}</span>
          <span>
            {taskCounts.done}/{taskCounts.total} tasks
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className="bg-blue-600 h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Link
        href={`/dashboard/projects/${id}`}
        className="inline-block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors"
      >
        View Project
      </Link>
    </div>
  )
}
