import type { Metadata } from 'next'
import { getEnv } from '@/lib/env'
import { Providers } from '@/app/providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'EtharaAI - Team Task Manager',
  description: 'A complete full-stack team task management application',
}

// Validate environment variables at build time
getEnv()

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
