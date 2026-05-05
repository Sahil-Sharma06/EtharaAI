'use client'

import { useSession } from 'next-auth/react'

export default function Navbar() {
  const { data: session } = useSession()

  return (
    <div className="bg-white border-b border-gray-200 h-16 flex items-center px-8 shadow-sm">
      <div className="flex-1">
        <h2 className="text-xl font-semibold text-gray-800">
          Welcome, {session?.user?.name}!
        </h2>
      </div>
    </div>
  )
}
