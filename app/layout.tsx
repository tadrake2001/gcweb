import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({ 
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "GODCHOSEN - Gaming Gear for Competitive Gamers",
  description: "GODCHOSEN - Premium gaming gear for competitive gamers. High-quality gaming keyboards, mice, and accessories designed for esports professionals.",
  keywords: "godchosen, gaming gear, gaming keyboard, gaming mouse, esports, competitive gaming, gaming accessories, gaming equipment",
  authors: [{ name: "GODCHOSEN" }],
  creator: "GODCHOSEN",
  publisher: "GODCHOSEN",
  formatDetection: {
    email: true,
    address: false,
    telephone: true,
  },
  metadataBase: new URL('https://godchosen.store'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "GODCHOSEN - Gaming Gear for Competitive Gamers",
    description: "Premium gaming gear for competitive gamers. High-quality gaming keyboards, mice, and accessories designed for esports professionals.",
    url: 'https://godchosen.store',
    siteName: 'GODCHOSEN',
    images: [
      {
        url: '/logo2.png',
        width: 1200,
        height: 630,
        alt: 'GODCHOSEN Gaming Gear',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "GODCHOSEN - Gaming Gear for Competitive Gamers",
    description: "Premium gaming gear for competitive gamers. High-quality gaming keyboards, mice, and accessories designed for esports professionals.",
    images: ['/logo2.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32", type: "image/x-icon" },
      { url: "/icon0.png", sizes: "192x192", type: "image/png" },
      { url: "/icon1.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
