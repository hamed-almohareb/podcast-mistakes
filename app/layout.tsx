import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "بودكاست أخطاء الإعلانات",
  description: "سبب كل الانهيارات الكوميدية في عالم التسويق",
  generator: "v0.app",
}

/**
 * The root layout for the application.
 * It sets up the HTML structure, fonts, and analytics.
 * @param {object} props - The props for the component.
 * @param {React.ReactNode} props.children - The content to display in the layout.
 * @returns {React.ReactElement} The root layout component.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
