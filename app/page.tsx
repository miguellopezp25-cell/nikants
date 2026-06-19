"use client"

import { useState } from "react"
import Navbar from "./components/Navbar"
import CartDrawer from "./components/CartDrawer"
import ProductCard from "./components/ProductCard"
import FilterBar from "./components/FilterBar"
import SizeComparison from "./components/SizeComparison"
import { products as allProducts } from "./data/products"

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false)
  const [filtered, setFiltered] = useState(allProducts)

  return (
    <>
      <Navbar onCartClick={() => setCartOpen(true)} />

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <section className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Catálogo de{" "}
            <span className="bg-gradient-to-r from-pink-400 to-sky-400 bg-clip-text text-transparent">
              Hormigas
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
            Explora nuestra colección de hormigas exóticas y nacionales.
            Cada especie incluye su nivel de dificultad, origen y precio.
          </p>
        </section>

        <FilterBar onFilter={setFiltered} />

        {filtered.length === 0 ? (
          <p className="py-16 text-center text-zinc-500">
            No se encontraron especies con los filtros seleccionados.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <section className="mt-20">
          <SizeComparison />
        </section>

        <footer className="mt-20 border-t border-pink-900/20 pt-8 text-center">
          <p className="text-sm text-zinc-600">
            © 2026 Nikants — Todos los derechos reservados
          </p>
        </footer>
      </main>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
