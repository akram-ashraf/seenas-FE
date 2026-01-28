import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Seena's Homely Pickles - Authentic Kerala Fish & Prawns Pickle",
  description: 'Authentic Kerala Fish & Prawns Pickle. Fresh from coast to your table. Goodness Made with Mom\'s Love.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
