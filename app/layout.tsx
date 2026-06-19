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
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-pink-500/20 blur-[120px]" />
          <div className="absolute -right-32 top-1/3 h-[500px] w-[500px] rounded-full bg-sky-400/15 blur-[120px]" />
        </div>
        <ToastProvider><CartProvider>{children}</CartProvider></ToastProvider>
      </body>
    </html>
  )
}
