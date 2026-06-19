"use client"

import { useState } from "react"
import Link from "next/link"
import type { Product } from "@/app/types"
import type { DetailContent } from "@/app/data/detalles"
import { useCart } from "@/app/context/CartContext"
import { useToast } from "@/app/context/ToastContext"
import CartDrawer from "@/app/components/CartDrawer"
import ImageGallery from "@/app/components/ImageGallery"

const difficultyLabels: Record<number, { label: string; color: string }> = {
  1: { label: "Muy Baja", color: "text-green-400" },
  2: { label: "Baja / Media", color: "text-lime-400" },
  3: { label: "Media", color: "text-yellow-400" },
  4: { label: "Alta", color: "text-orange-400" },
  5: { label: "Muy Alta", color: "text-red-400" },
}

export default function DetailClient({
  product,
  detail,
}: {
  product: Product
  detail: DetailContent | null
}) {
  const [cartOpen, setCartOpen] = useState(false)
  const { addItem } = useCart()
  const { showToast } = useToast()
  const diff = difficultyLabels[product.difficulty]

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="sticky top-0 z-40 border-b border-pink-900/30 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-3 text-white transition-colors hover:text-pink-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span className="text-xl font-bold tracking-tight">
              Nik<span className="text-pink-400">ants</span>
            </span>
          </Link>

          <button
            onClick={() => setCartOpen(true)}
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
            Carrito
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-pink-400"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Volver al catálogo
        </Link>

        <div className="overflow-hidden rounded-2xl border border-pink-900/20 bg-zinc-900/60">
          <ImageGallery images={product.gallery} />

          <div className="space-y-6 p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-bold text-white sm:text-4xl">
                  {product.name}
                </h1>
                {product.label && product.available && (
                  <span className="rounded-full border border-pink-500/60 px-3 py-0.5 text-xs font-medium text-pink-300">
                    {product.label}
                  </span>
                )}
                {!product.available && (
                  <span className="rounded-full border border-red-500 px-3 py-0.5 text-xs font-semibold text-red-400">
                    Agotada
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-zinc-500">
                {product.origin}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {product.available ? (
                <span className="text-3xl font-bold text-pink-400">
                  ${product.price.toLocaleString()}{" "}
                  <span className="text-sm font-normal text-zinc-500">MXN</span>
                </span>
              ) : (
                <span className="text-2xl font-semibold text-red-400">
                  Agotada temporalmente
                </span>
              )}
              <span
                className={`rounded-full border border-current px-3 py-1 text-xs font-medium ${diff.color}`}
              >
                Dificultad {product.difficulty}/5 — {diff.label}
              </span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`h-3 w-3 rounded-full ${
                      level <= product.difficulty ? "bg-pink-500" : "bg-zinc-700"
                    }`}
                  />
                ))}
              </div>
            </div>

            {product.available && (
              <button
                onClick={() => { addItem(product); showToast(`${product.name} agregada al carrito`) }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-pink-600 px-6 py-3 text-base font-medium text-white transition-all hover:bg-pink-500 hover:shadow-lg hover:shadow-pink-600/30 active:scale-95 sm:w-auto"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Agregar al carrito — ${product.price.toLocaleString()} MXN
              </button>
            )}

            <hr className="border-pink-900/20" />

            {detail ? (
              <div className="space-y-8">
                <p className="text-base leading-relaxed text-zinc-300">
                  {detail.summary}
                </p>
                {detail.sections.map((section, i) => (
                  <section key={i}>
                    <h2 className="mb-3 text-xl font-semibold text-white">
                      {section.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {section.content}
                    </p>
                  </section>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                <p className="text-base leading-relaxed text-zinc-300">
                  {product.characteristics}
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <InfoField label="Distribución" value={product.distribution} />
                  <InfoField label="Tamaño" value={product.size} />
                  <InfoField label="Coloración" value={product.color} />
                  <InfoField label="Hábitat" value={product.habitat} />
                  <InfoField label="Alimentación" value={product.diet} />
                  <InfoField label="Temperatura" value={product.temperature} />
                  <InfoField label="Humedad" value={product.humidity} />
                  <InfoField label="Diapausa" value={product.diapause} />
                  <InfoField
                    label="Comportamiento"
                    value={product.behavior}
                  />
                  <InfoField
                    label="Tamaño de Colonia"
                    value={product.colonySize}
                  />
                  <InfoField
                    label="Características"
                    value={product.characteristics}
                    fullWidth
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}

function InfoField({
  label,
  value,
  fullWidth,
}: {
  label: string
  value: string
  fullWidth?: boolean
}) {
  return (
    <div className={fullWidth ? "sm:col-span-2" : undefined}>
      <p className="mb-0.5 text-xs font-medium uppercase tracking-wider text-pink-400">
        {label}
      </p>
      <p className="text-sm leading-relaxed text-zinc-300">{value}</p>
    </div>
  )
}
