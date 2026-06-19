"use client"

import { useCart } from "../context/CartContext"

interface NavbarProps {
  onCartClick: () => void
}

export default function Navbar({ onCartClick }: NavbarProps) {
  const { totalItems } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-pink-900/30 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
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
        </div>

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
          <span>Carrito</span>
          {totalItems > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-[10px] font-bold text-white">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
