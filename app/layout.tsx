import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'KarrierKód - AI CV Generator',
    description: 'AI-alapú motivációs levél és email generátor.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="hu" className="dark">
            <body className={inter.className}>{children}</body>
        </html>
    )
}
