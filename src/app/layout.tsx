import type { Metadata } from 'next'
import './globals.scss'  

export const metadata: Metadata = {
  title: 'Екатерина Бурыгина | Frontend-разработчик',
  description: 'Портфолио frontend-разработчика. React, TypeScript, Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}