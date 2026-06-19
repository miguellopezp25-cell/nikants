"use client"

import type { Product } from "../types"

const difficultyLabels: Record<number, { label: string; color: string }> = {
  1: { label: "Muy Baja", color: "text-green-400" },
  2: { label: "Baja / Media", color: "text-lime-400" },
  3: { label: "Media", color: "text-yellow-400" },
  4: { label: "Alta", color: "text-orange-400" },
  5: { label: "Muy Alta", color: "text-red-400" },
}

interface ProductModalProps {
  product: Product
  onClose: () => void
  onAddToCart: (product: Product) => void
}

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const diff = difficultyLabels[product.difficulty]

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-pink-900/30 bg-zinc-950 shadow-2xl">
          <div className="relative">
            <div className="aspect-[16/9] overflow-hidden bg-zinc-800">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            <button
              onClick={onClose}
              className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm transition-colors hover:bg-pink-900/80"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="space-y-5 p-6">
            <div>
              <h2 className="text-2xl font-bold text-white">
                {product.name}
              </h2>
              <p className="mt-1 text-sm text-zinc-500">{product.origin}</p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold text-pink-400">
                ${product.price.toLocaleString()}{" "}
                <span className="text-sm font-normal text-zinc-500">MXN</span>
              </span>
              <span
                className={`rounded-full border border-current px-3 py-1 text-xs font-medium ${diff.color}`}
              >
                Dificultad {product.difficulty}/5 — {diff.label}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <DetailField
                label="Distribución"
                value={product.distribution}
              />
              <DetailField label="Tamaño" value={product.size} />
              <DetailField label="Coloración" value={product.color} />
              <DetailField label="Hábitat" value={product.habitat} />
              <DetailField label="Alimentación" value={product.diet} />
              <DetailField
                label="Temperatura"
                value={product.temperature}
              />
              <DetailField label="Humedad" value={product.humidity} />
              <DetailField label="Diapausa" value={product.diapause} />
              <DetailField
                label="Comportamiento"
                value={product.behavior}
                fullWidth
              />
              <DetailField
                label="Tamaño de Colonia"
                value={product.colonySize}
              />
              <DetailField
                label="Características"
                value={product.characteristics}
                fullWidth
              />
            </div>

            <button
              onClick={() => {
                onAddToCart(product)
                onClose()
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-pink-600 px-6 py-3 text-base font-medium text-white transition-all hover:bg-pink-500 hover:shadow-lg hover:shadow-pink-600/30 active:scale-95"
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
          </div>
        </div>
      </div>
    </>
  )
}

function DetailField({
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
