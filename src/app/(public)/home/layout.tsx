// app/layout.tsx
import type { Metadata } from "next"
import "./globals.css" // Tailwind/global styles

export const metadata: Metadata = {
  title: "Meal App",
  description: "Discover and order delicious meals",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-gray-900">
        
        {children}
      </body>
    </html>
  )
}
