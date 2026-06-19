"use client"

import { useState } from "react"
import Link from "next/link"
import type { Product } from "../types"
import { products } from "../data/products"

function parseQueenSize(sizeStr: string): number {
  const match = sizeStr.match(/Reina:\s*(\d+)\s*[-–]\s*(\d+)/)
  if (match) return Math.max(Number(match[1]), Number(match[2]))
  const fallback = sizeStr.match(/(\d+)\s*[-–]\s*(\d+)\s*mm/)
  if (fallback) return Math.max(Number(fallback[1]), Number(fallback[2]))
  return 0
}

function parseSizeLabel(sizeStr: string): string {
  const match = sizeStr.match(/(?:Reina|Obreras):\s*[\d\s\-–.]+mm/)
  return match ? match[0] : sizeStr
}

interface SizeItem {
  product: Product
  queenSize: number
  label: string
}

export default function SizeComparison() {
  const [sortBy, setSortBy] = useState<"size" | "name">("size")

  const sizes: SizeItem[] = products
    .map((p) => ({
      product: p,
      queenSize: parseQueenSize(p.size),
      label: parseSizeLabel(p.size),
    }))
    .sort((a, b) =>
      sortBy === "size"
        ? b.queenSize - a.queenSize
        : a.product.name.localeCompare(b.product.name)
    )

  const maxSize = Math.max(...sizes.map((s) => s.queenSize))

  return (
    <div className="rounded-2xl border border-pink-900/20 bg-zinc-900/60 p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-white">
          Comparativa de Tamaños
        </h2>
        <div className="flex gap-2">
          {[
            { value: "size", label: "Tamaño" },
            { value: "name", label: "Nombre" },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSortBy(opt.value as "size" | "name")}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                sortBy === opt.value
                  ? "bg-pink-600 text-white"
                  : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {sizes.map((item) => (
          <Link
            key={item.product.id}
            href={`/hormiga/${item.product.id}`}
            className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-pink-900/15"
          >
            <span className="w-32 shrink-0 truncate text-sm text-zinc-300 transition-colors group-hover:text-pink-400 sm:w-44 md:w-56">
              {item.product.name}
            </span>
            <div className="relative h-4 flex-1 overflow-hidden rounded-full bg-zinc-800 sm:h-5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-pink-600 to-pink-400 transition-all duration-500"
                style={{ width: `${(item.queenSize / maxSize) * 100}%` }}
              />
            </div>
            <span className="hidden w-20 shrink-0 text-right text-xs text-zinc-500 sm:block md:w-28">
              {item.queenSize} mm
            </span>
          </Link>
        ))}
      </div>

      <p className="mt-4 text-xs text-zinc-600">
        * Basado en el tamaño de la reina (o el mayor tamaño disponible para
        especies sin reina).
      </p>
    </div>
  )
}
