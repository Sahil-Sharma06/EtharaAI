'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Task {
  id: string
  title: string
  status: string
  priority: string
  dueDate: string | null
  projectId: string
  project?: {
    id: string
    name: string
  }
}

interface GroupedTasks {
  [projectName: string]: Task[]
}

export default function MyTasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [groupedTasks, setGroupedTasks] = useState<GroupedTasks>({})

  useEffect(() => {
    fetchMyTasks()
  }, [])

  useEffect(() => {
    groupTasksByProject()
  }, [tasks])

  const fetchMyTasks = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/projects')
      const projects = await res.json()

      // Fetch all tasks for all projects
      const allTasks: Task[] = []
      for (const project of projects) {
        const tasksRes = await fetch(`/api/projects/${project.id}/tasks`)
        const projectTasks = await tasksRes.json()
        allTasks.push(
          ...projectTasks.map((task: Task) => ({
            ...task,
            project: { id: project.id, name: project.name },
          }))
        )
      }

      setTasks(allTasks)
    } catch (error) {
      console.error('Failed to fetch tasks:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const groupTasksByProject = () => {
    const grouped: GroupedTasks = {}
    tasks.forEach((task) => {
      const projectName = task.project?.name || 'Unknown Project'
      if (!grouped[projectName]) {
        grouped[projectName] = []
      }
      grouped[projectName].push(task)
    })
    setGroupedTasks(grouped)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'TODO':
        return 'bg-gray-100 text-gray-800'
      case 'IN_PROGRESS':
        return 'bg-blue-100 text-blue-800'
      case 'DONE':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'LOW':
        return 'text-green-600'
      case 'MEDIUM':
        return 'text-yellow-600'
      case 'HIGH':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const formatDate = (date: string | null) => {
    if (!date) return 'No date'
    return new Date(date).toLocaleDateString()
  }

  if (isLoading) {
    return <div className="text-center py-12">Loading your tasks...</div>
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>

      {Object.keys(groupedTasks).length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
          No tasks assigned to you
        </div>
      ) : (
        Object.entries(groupedTasks).map(([projectName, projectTasks]) => (
          <div key={projectName} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h2 className="text-xl font-semibold text-gray-800">
                {projectName}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {projectTasks.length} task{projectTasks.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="divide-y divide-gray-200">
              {projectTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900">
                        {task.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-2">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            task.status
                          )}`}
                        >
                          {task.status === 'IN_PROGRESS'
                            ? 'In Progress'
                            : task.status}
                        </span>
                        <span className={`text-sm font-medium ${getPriorityColor(task.priority)}`}>
                          {task.priority} Priority
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">
                        Due: {formatDate(task.dueDate)}
                      </p>
                    </div>
                    <Link
                      href={`/dashboard/projects/${task.project?.id}`}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors whitespace-nowrap"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  )
}
