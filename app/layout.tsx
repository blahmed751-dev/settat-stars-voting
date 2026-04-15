import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Voting App',
  description: 'A real-time voting application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
