import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "FAQ — Nikants",
  description:
    "Preguntas frecuentes sobre la compra, cuidado y envío de hormigas en Nikants.",
}

const faqs = [
  {
    q: "¿Cómo realizo un pedido?",
    a: "Agrega las especies que desees al carrito desde nuestro catálogo. Una vez listo, abre el carrito y presiona 'Enviar por WhatsApp'. Se abrirá un chat con tu orden lista para confirmar.",
  },
  {
    q: "¿Qué formas de pago aceptan?",
    a: "Aceptamos transferencia bancaria, depósito en OXXO y pagos con tarjeta (próximamente). El pago se coordina directamente por WhatsApp después de realizar tu pedido.",
  },
  {
    q: "¿Hacen envíos a toda la República?",
    a: "Sí, enviamos a todo México. Los envíos se realizan a través de mensajería con paquetería especializada en animales vivos. El costo de envío se cotiza dependiendo del destino.",
  },
  {
    q: "¿Cómo empacan las hormigas para el envío?",
    a: "Empacamos cada colonia en contenedores seguros con ventilación, sustrato adecuado y protección térmica según la temporada. El embalaje está diseñado para que las hormigas viajen seguras hasta 72 horas.",
  },
  {
    q: "¿Qué hago si la colonia llega en mal estado?",
    a: "Toma fotos y video del paquete y la colonia al recibirlo, y envíanoslo por WhatsApp. Evaluaremos el caso y te daremos solución: reemplazo o reembolso.",
  },
  {
    q: "¿Ofrecen garantía?",
    a: "Sí, ofrecemos garantía de llegada con vida. Si la colonia presenta problemas dentro de las primeras 48 horas, contáctanos para asistencia.",
  },
  {
    q: "¿Puedo comprar si soy principiante?",
    a: "¡Claro! Muchas de nuestras especies son ideales para principiantes (dificultad 1-2). Cada producto incluye una ficha de cuidados detallada. Si tienes dudas, escríbenos por WhatsApp y te asesoramos.",
  },
  {
    q: "¿Las hormigas son capturadas de la naturaleza?",
    a: "La mayoría de nuestras especies provienen de criaderos especializados. Trabajamos con proveedores éticos y responsables. Algunas especies nacionales pueden ser recolectadas de forma controlada con los permisos correspondientes.",
  },
  {
    q: "¿Qué incluye el kit de inicio?",
    a: "Dependiendo de la especie, la colonia incluye la reina, obreras, cría (huevos, larvas y pupas), y en algunos casos un tubo de ensayo con agua y alimento inicial. Revisa la descripción de cada producto para más detalles.",
  },
]

export default function FAQPage() {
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
          Preguntas Frecuentes
        </h1>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group overflow-hidden rounded-xl border border-pink-900/20 bg-zinc-900/60 transition-all open:border-pink-700/40"
            >
              <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-sm font-medium text-white transition-colors hover:text-pink-400">
                {faq.q}
                <svg
                  className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <div className="border-t border-pink-900/20 px-5 py-4 text-sm leading-relaxed text-zinc-400">
                {faq.a}
              </div>
            </details>
          ))}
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
