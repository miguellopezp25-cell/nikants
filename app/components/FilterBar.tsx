"use client"

import { useState, useMemo } from "react"
import { products } from "../data/products"

function getGenus(name: string): string {
  return name.split(" ")[0]
}

const allGenera = [...new Set(products.map((p) => getGenus(p.name)))].sort()

interface Filters {
  search: string
  genus: string | null
  available: boolean | null
  sort: "default" | "price-asc" | "price-desc" | "difficulty" | "name"
}

interface FilterBarProps {
  onFilter: (filtered: typeof products) => void
}

export default function FilterBar({ onFilter }: FilterBarProps) {
  const [filters, setFilters] = useState<Filters>({
    search: "",
    genus: null,
    available: null,
    sort: "default",
  })
  const [showFilters, setShowFilters] = useState(false)

  const update = (partial: Partial<Filters>) => {
    const next = { ...filters, ...partial }
    setFilters(next)
    apply(next)
  }

  const apply = (f: Filters) => {
    let result = [...products]

    if (f.search) {
      const q = f.search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q)
      )
    }

    if (f.genus) {
      result = result.filter((p) => getGenus(p.name) === f.genus)
    }

    if (f.available !== null) {
      result = result.filter((p) => p.available === f.available)
    }

    switch (f.sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "difficulty":
        result.sort((a, b) => a.difficulty - b.difficulty)
        break
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
    }

    onFilter(result)
  }

  return (
    <div className="mb-8 space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Buscar especie..."
            value={filters.search}
            onChange={(e) => update({ search: e.target.value })}
            className="w-full rounded-full border border-pink-800/30 bg-zinc-900 py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
          />
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-all ${
            showFilters
              ? "border-pink-500 bg-pink-900/30 text-pink-300"
              : "border-pink-800/30 text-zinc-400 hover:border-pink-500 hover:text-pink-300"
          }`}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Filtros
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => update({ genus: null })}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all ${
            filters.genus === null
              ? "bg-pink-600 text-white"
              : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
          }`}
        >
          Todas
        </button>
        {allGenera.map((g) => (
          <button
            key={g}
            onClick={() => update({ genus: g })}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all ${
              filters.genus === g
                ? "bg-pink-600 text-white"
                : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {showFilters && (
        <div className="flex flex-wrap gap-3 rounded-xl border border-pink-900/20 bg-zinc-900/60 p-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Disponibilidad
            </span>
            <div className="flex gap-2">
              {[
                { value: null, label: "Todas" },
                { value: true, label: "Disponibles" },
                { value: false, label: "Agotadas" },
              ].map((opt) => (
                <button
                  key={String(opt.value)}
                  onClick={() => update({ available: opt.value as boolean | null })}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                    filters.available === opt.value
                      ? "bg-pink-600 text-white"
                      : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Ordenar
            </span>
            <div className="flex gap-2">
              {[
                { value: "default", label: "Defecto" },
                { value: "price-asc", label: "Menor precio" },
                { value: "price-desc", label: "Mayor precio" },
                { value: "difficulty", label: "Dificultad" },
                { value: "name", label: "Nombre" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => update({ sort: opt.value as Filters["sort"] })}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                    filters.sort === opt.value
                      ? "bg-pink-600 text-white"
                      : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
