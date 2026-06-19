"use client"

import Image from "next/image"
import Link from "next/link"
import type { Product } from "../types"
import { useCart } from "../context/CartContext"
import { useToast } from "../context/ToastContext"

const difficultyLabels: Record<number, { label: string; color: string }> = {
  1: { label: "Muy Baja", color: "text-green-400" },
  2: { label: "Baja / Media", color: "text-lime-400" },
  3: { label: "Media", color: "text-yellow-400" },
  4: { label: "Alta", color: "text-orange-400" },
  5: { label: "Muy Alta", color: "text-red-400" },
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const { showToast } = useToast()
  const diff = difficultyLabels[product.difficulty]

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-pink-900/20 bg-zinc-900/60 transition-all duration-300 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-900/20">
      <Link href={`/hormiga/${product.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-zinc-800">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {!product.available && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/70">
              <span className="rounded-full border border-red-500 px-4 py-1.5 text-sm font-semibold text-red-400">
                Agotada
              </span>
            </div>
          )}
          {product.label && product.available && (
            <span className="absolute right-2 top-2 rounded-full border border-pink-500/60 bg-black/60 px-2.5 py-0.5 text-[11px] font-medium text-pink-300 backdrop-blur-sm">
              {product.label}
            </span>
          )}
        </div>
      </Link>

      <div className="space-y-3 p-5">
        <Link href={`/hormiga/${product.id}`}>
          <h3 className="text-lg font-semibold text-white transition-colors hover:text-pink-400">
            {product.name}
          </h3>
          <p className="text-xs italic text-zinc-500">{product.origin}</p>
        </Link>

        <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {product.diet}
        </p>

        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Dificultad:</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className={`h-2.5 w-2.5 rounded-full ${
                  level <= product.difficulty ? "bg-pink-500" : "bg-zinc-700"
                }`}
              />
            ))}
          </div>
          <span className={`text-xs font-medium ${diff.color}`}>
            {diff.label}
          </span>
        </div>

        <div className="flex items-center justify-between pt-2">
          {product.available ? (
            <span className="text-xl font-bold text-pink-400">
              ${product.price.toLocaleString()}{" "}
              <span className="text-xs font-normal text-zinc-500">MXN</span>
            </span>
          ) : (
            <span className="text-base font-medium text-red-400">Agotada</span>
          )}

          {product.available && (
            <button
              onClick={() => { addItem(product); showToast(`${product.name} agregada al carrito`) }}
              className="flex items-center gap-1.5 rounded-full bg-pink-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-pink-500 hover:shadow-md hover:shadow-pink-600/30 active:scale-95"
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
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Agregar
            </button>
          )}
        </div>

        <Link
          href={`/hormiga/${product.id}`}
          className="flex w-full items-center justify-center gap-1.5 rounded-full border border-pink-700/40 px-4 py-2 text-xs font-medium text-pink-300 transition-all hover:border-pink-500 hover:bg-pink-900/20 hover:text-pink-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Conoce sobre esta hormiga
        </Link>
      </div>
    </div>
  )
}
