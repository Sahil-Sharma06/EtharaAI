'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true)
  const pathname = usePathname()
  const { data: session } = useSession()

  const links = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/dashboard/my-tasks', label: 'My Tasks', icon: '✓' },
    { href: '/dashboard/projects', label: 'Projects', icon: '📁' },
  ]

  if (session?.user?.role === 'ADMIN') {
    links.push({ href: '/dashboard/admin', label: 'Admin', icon: '⚙️' })
  }

  const isActive = (href: string) => pathname === href

  return (
    <>
      {/* Mobile menu button - shown only on mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-lg"
      >
        ☰
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-slate-900 text-white transition-all duration-300 z-40 ${
          isOpen ? 'w-64' : 'w-20'
        } md:w-64`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-slate-700">
            <h1 className={`font-bold ${isOpen ? 'text-xl' : 'text-sm'}`}>
              {isOpen ? 'EtharaAI' : 'E'}
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                  isActive(link.href)
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-slate-800'
                }`}
              >
                <span className="text-lg">{link.icon}</span>
                <span className={`${isOpen ? 'block' : 'hidden'}`}>
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Footer - User Info */}
          <div className="p-4 border-t border-slate-700">
            {session?.user && (
              <div className={isOpen ? 'space-y-3' : 'text-center'}>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                    {session.user.name
                      ?.split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  {isOpen && (
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {session.user.name}
                      </p>
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          session.user.role === 'ADMIN'
                            ? 'bg-purple-600'
                            : 'bg-gray-600'
                        }`}
                      >
                        {session.user.role}
                      </span>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => signOut()}
                  className={`w-full px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-sm transition-colors ${
                    isOpen ? '' : 'px-2'
                  }`}
                >
                  {isOpen ? 'Sign Out' : '←'}
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
