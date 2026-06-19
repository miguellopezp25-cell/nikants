"use client"

import { useState } from "react"
import Link from "next/link"
import { useCart } from "../context/CartContext"

interface NavLink {
  href: string
  label: string
  external?: boolean
}

interface NavbarProps {
  onCartClick: () => void
}

export default function Navbar({ onCartClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { totalItems } = useCart()

  const navLinks: NavLink[] = [
    { href: "/", label: "Catálogo" },
    { href: "/nosotros", label: "Nosotros" },
    { href: "/cuidados", label: "Cuidados" },
    { href: "/faq", label: "FAQ" },
    { href: "https://kukulkan.store/", label: "Hormigueros", external: true },
  ]

  function renderLink(link: NavLink, className: string) {
    if (link.external) {
      return (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
          {link.label}
          <svg className="ml-1 inline-block h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      )
    }
    return (
      <Link key={link.href} href={link.href} className={className}>
        {link.label}
      </Link>
    )
  }

  return (
    <header className="sticky top-0 z-40 border-b border-pink-900/30 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-full border border-pink-500/50">
              <img
                src="/ants/logo.png"
                alt="Nikants"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Nik<span className="text-pink-400">ants</span>
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-6 sm:flex">
          {navLinks.map((link) =>
            renderLink(link, "text-sm text-zinc-400 transition-colors hover:text-pink-400")
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-pink-900/20 hover:text-pink-300 sm:hidden"
            aria-label="Menú"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <button
          onClick={onCartClick}
          className="relative flex items-center gap-2 rounded-full border border-pink-700/50 px-4 py-2 text-sm font-medium text-white transition-all hover:border-pink-500 hover:bg-pink-900/30"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-pink-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
            />
          </svg>
          <span className="hidden sm:inline">Carrito</span>
          {totalItems > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-[10px] font-bold text-white">
              {totalItems}
            </span>
          )}
        </button>
      </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-pink-900/30 bg-black/95 px-4 pb-4 pt-2 sm:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) =>
              link.external
                ? renderLink(link, "rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-pink-900/20 hover:text-pink-300")
                : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-pink-900/20 hover:text-pink-300"
                  >
                    {link.label}
                  </Link>
                )
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
