import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { CartProvider } from "./context/CartContext"
import { ToastProvider } from "./context/ToastContext"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Nikants - Hormigas para coleccionistas",
  description:
    "Tienda especializada en hormigas exóticas para coleccionistas y entusiastas de la myrmecología.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0a0a] font-sans text-white">
        <ToastProvider><CartProvider>{children}</CartProvider></ToastProvider>
      </body>
    </html>
  )
}
