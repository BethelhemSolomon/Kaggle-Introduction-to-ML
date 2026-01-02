import './globals.css'
import type { Metadata } from 'next'
import { AppProvider } from '@/src/contexts/AppContext'
import { Header } from '@/src/components/Header'
import { Footer } from '@/src/components/Footer'
import { Toaster } from '@/src/components/ui/sonner'
import React from 'react'
export const metadata: Metadata = {
  title: 'AWS-2026 - Africa Water Security Conference',
  description: 'The First Africa Water Security Conference - Towards a Water-Secure and Resilient Africa',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
            <Toaster />
          </div>
        </AppProvider>
      </body>
    </html>
  )
}

