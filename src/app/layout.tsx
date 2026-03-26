import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Workbench - Build and Ship CAD Projects',
  description: 'Build amazing CAD projects, journal your progress, and compete for prizes in the YSWS competition',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-dark text-light">
        {children}
      </body>
    </html>
  )
}
