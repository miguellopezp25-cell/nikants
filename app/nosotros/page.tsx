import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Nosotros — Nikants",
  description:
    "Conoce más sobre Nikants, tu tienda especializada en hormigas exóticas y nacionales en México.",
}

export default function NosotrosPage() {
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
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="mb-8 text-3xl font-bold text-white sm:text-4xl">
          Sobre Nosotros
        </h1>

        <div className="space-y-6 text-base leading-relaxed text-zinc-300">
          <p>
            En <strong className="text-pink-400">Nikants</strong> somos
            apasionados del fascinante mundo de la mirmecología. Desde
            nuestros inicios, nos hemos dedicado a la cría, cuidado y
            comercialización de hormigas exóticas y nacionales en México.
          </p>

          <p>
            Creemos que cada colonia es un pequeño ecosistema lleno de
            inteligencia colectiva y belleza natural. Nuestra misión es
            acercar esta pasión a más personas, ofreciendo especies
            saludables, información clara y acompañamiento constante.
          </p>

          <p>
            Trabajamos con proveedores y criadores responsables que
            comparten nuestros valores de bienestar animal y
            sostenibilidad. Cada hormiga que llega a ti ha sido cuidada
            con el mayor respeto.
          </p>

          <p>
            Ya seas un principiante curioso o un experto coleccionista,
            estamos aquí para ayudarte a encontrar la especie ideal y
            brindarte el soporte que necesitas.
          </p>
        </div>

        <hr className="my-10 border-pink-900/20" />

        <div className="rounded-2xl border border-pink-900/20 bg-zinc-900/60 p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-semibold text-white">
            Hormigueros Profesionales
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-zinc-400">
            Trabajamos con <strong className="text-pink-400">Kukulkan 3K</strong>,
            fabricantes de hormigueros profesionales hechos con tecnología 3D y
            corte láser. Bebederos, racks, forrajeos y módulos personalizados
            para todo tipo de especies.
          </p>
          <a
            href="https://kukulkan.store/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-pink-500"
          >
            Visitar Kukulkan.store
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        <hr className="my-10 border-pink-900/20" />

        <div className="rounded-2xl border border-pink-900/20 bg-zinc-900/60 p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-semibold text-white">
            Contacto
          </h2>
          <div className="space-y-3 text-sm text-zinc-400">
            <p>
              <span className="text-pink-400">WhatsApp:</span>{" "}
              +52 81 3441 7627
            </p>
            <p>
              <span className="text-pink-400">WhatsApp:</span>{" "}
              +52 81 4302 1230
            </p>
            <p>
              <span className="text-pink-400">Ubicación:</span>{" "}
              Monterrey, Nuevo León, México
            </p>
          </div>
        </div>

        <footer className="mt-16 border-t border-pink-900/20 pt-8 text-center">
          <Link
            href="/"
            className="text-sm text-zinc-500 transition-colors hover:text-pink-400"
          >
            ← Volver al catálogo
          </Link>
        </footer>
      </main>
    </div>
  )
}
