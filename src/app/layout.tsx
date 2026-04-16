import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Duy Pham | AI Engineer',
  description:
    'Portfolio of Pham Dinh Anh Duy — Fresher AI Engineer specializing in machine learning, deep learning, and data engineering.',
  keywords: ['AI Engineer', 'Machine Learning', 'Data Science', 'Portfolio', 'Vietnam'],
  authors: [{ name: 'Pham Dinh Anh Duy' }],
  openGraph: {
    title: 'Duy Pham | AI Engineer',
    description:
      'Portfolio of Pham Dinh Anh Duy — Fresher AI Engineer specializing in machine learning, deep learning, and data engineering.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} antialiased bg-bg-primary text-text-primary`}
      >
        {children}
      </body>
    </html>
  )
}
